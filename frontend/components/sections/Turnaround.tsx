import { turnaroundEstimates } from "@/lib/production";

export default function Turnaround() {
  const confirmed = turnaroundEstimates.filter(item => item.confirmed && item.estimate.trim());
  if (!confirmed.length) return null;
  return (
    <div className="mt-10 border-t border-[#1E1E2E] pt-8">
      <h3 className="mb-3 text-lg font-bold text-[#E2E8F0]">Estimated production time</h3>
      <p className="mb-5 text-sm leading-6 text-[#94A3B8]">Timing depends on the brief, asset readiness, and revision scope. We&apos;ll agree on the schedule before production.</p>
      <dl className="grid gap-4 sm:grid-cols-2">{confirmed.map(item => <div key={item.deliverable}><dt className="text-sm text-[#94A3B8]">{item.deliverable}</dt><dd className="mt-1 text-base font-bold text-[#00F5FF]">{item.estimate}</dd></div>)}</dl>
    </div>
  );
}
