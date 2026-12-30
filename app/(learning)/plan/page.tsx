import type { Metadata } from "next";
import PortfolioPlan from "@/components/plan/PortfolioPlan";

export const metadata: Metadata = {
  title: "Your portfolio plan — Investing Studio",
  description: "Every decision you have recorded across Investment Foundations, gathered into one portfolio plan.",
};

export default function PlanPage() {
  return <PortfolioPlan />;
}
