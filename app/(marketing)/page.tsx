import ChosenHomePage from "@/components/marketing/ChosenHomePage";
import { HOMEPAGE } from "@/lib/homepage-version";
import Cinema from "./cinema/Cinema";

export const revalidate = 60;

export default function Page({ searchParams }: { searchParams: { scene?: string } }) {
  return (
    <>
      <Cinema initialScene={searchParams.scene} editorial />
      <div id="explore">
        <ChosenHomePage version={HOMEPAGE} />
      </div>
    </>
  );
}
