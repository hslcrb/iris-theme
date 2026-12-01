import { DiagonalReviewDrift } from "@/components/ui/diagonal-review-drift";
import "./review-drift.css";
export default function Demo() {
  return <main className="review-drift-demo min-h-screen w-full min-w-0 bg-[#f4f3ef]" style={{ width: "100%", flex: "0 0 100%", minWidth: 0 }}><div className="flex items-center justify-between px-6 py-4 text-xs font-medium uppercase tracking-widest text-neutral-600"><span>Scroll to explore</span><span aria-hidden="true">↓</span></div><DiagonalReviewDrift /></main>;
}
