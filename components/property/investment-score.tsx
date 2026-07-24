import { TrendingUp } from "lucide-react";

function scoreLabel(score: number) {
  if (score >= 85) return { label: "Exceptional", color: "text-emerald-600" };
  if (score >= 70) return { label: "Strong", color: "text-emerald-600" };
  if (score >= 55) return { label: "Moderate", color: "text-amber-600" };
  return { label: "Cautious", color: "text-red-500" };
}

export function InvestmentScoreCard({
  score,
  roi,
}: {
  score: number;
  roi: number;
}) {
  const { label, color } = scoreLabel(score);
  const circumference = 2 * Math.PI * 42;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-soft">
      <div className="mb-5 flex items-center gap-2.5">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-50 text-gold-600">
          <TrendingUp className="h-5 w-5" />
        </div>
        <div>
          <h3 className="font-display text-base font-semibold text-navy-900">Investment Outlook</h3>
          <p className="text-xs text-muted-foreground">Based on location and property fundamentals</p>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative h-28 w-28 shrink-0">
          <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
            <circle cx="50" cy="50" r="42" fill="none" stroke="#EEF1F6" strokeWidth="10" />
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="#B8874F"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-display text-2xl font-bold text-navy-950">{score}</span>
            <span className="text-[0.6rem] text-muted-foreground">/ 100</span>
          </div>
        </div>
        <div>
          <p className={`font-display text-sm font-bold ${color}`}>{label} Opportunity</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Estimated ROI of <span className="font-semibold text-navy-900">{roi}% annually</span> based on
            comparable rental yields and price appreciation in this corridor.
          </p>
        </div>
      </div>
    </div>
  );
}
