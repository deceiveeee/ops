import type { SupabaseClient } from "@supabase/supabase-js";
import { decode, forCloud, merge, type Snapshot } from "./snapshot";

// Postgres JSONB can reorder object keys. Avoid writes solely for key order.
function sameRecord(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (!a || !b || typeof a !== "object" || typeof b !== "object") return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  return Object.keys(a).length === Object.keys(b).length &&
    Object.entries(a).every(([key, value]) => Object.prototype.hasOwnProperty.call(b, key) &&
      sameRecord(value, (b as Record<string, unknown>)[key]));
}

// Re-read before every write. A second device can change progress between
// requests, so only replace the version that was actually merged.
export async function syncProgress(
  client: SupabaseClient,
  uid: string,
  current: () => Snapshot,
  active: () => boolean,
  accept: (snapshot: Snapshot) => void,
) {
  for (let attempt = 0; attempt < 4 && active(); attempt++) {
    const { data, error } = await client.from("user_progress")
      .select("completion,updated_at").eq("user_id", uid).maybeSingle();
    if (!active()) return;
    if (error) throw error;
    const remote = decode(data?.completion);
    const merged = merge(current(), remote);
    accept(merged);
    const completion = forCloud(merged);
    if (data && sameRecord(completion, data.completion)) return;
    const stamp = Math.max(Date.now(), data ? Date.parse(data.updated_at) + 1 : 0);
    const row = { user_id: uid, completion, updated_at: new Date(stamp).toISOString() };
    if (!data) {
      const insert = await client.from("user_progress").insert(row);
      if (insert.error?.code === "23505") continue;
      if (insert.error) throw insert.error;
      return;
    }
    const update = await client.from("user_progress").update(row)
      .eq("user_id", uid).eq("updated_at", data.updated_at).select("updated_at").maybeSingle();
    if (update.error) throw update.error;
    if (update.data) return;
  }
  if (active()) throw new Error("Progress changed while saving.");
}
