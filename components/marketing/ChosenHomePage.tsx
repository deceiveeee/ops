import ClassicHomePage from "@/components/marketing/classic/ClassicHomePage";
import HomePage from "@/components/marketing/HomePage";
import type { HomepageVersion } from "@/lib/homepage-version";
import { firstSteps, learningPath } from "@/lib/learning-path";

export default function ChosenHomePage({ version }: { version: HomepageVersion }) {
  if (version === "classic") return <ClassicHomePage />;
  return <HomePage path={learningPath()} steps={firstSteps()} />;
}
