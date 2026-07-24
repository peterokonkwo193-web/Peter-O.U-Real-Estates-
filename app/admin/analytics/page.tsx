import { properties } from "@/lib/data/properties";
import { formatNaira, formatNumber } from "@/lib/utils";

function groupCount<T extends string>(items: T[]) {
  return items.reduce<Record<string, number>>((acc, item) => {
    acc[item] = (acc[item] ?? 0) + 1;
    return acc;
  }, {});
}

function BarList({ data, colorClass }: { data: [string, number][]; colorClass: string }) {
  const max = Math.max(...data.map(([, v]) => v), 1);
  return (
    <div className="space-y-3">
      {data.map(([label, value]) => (
        <div key={label}>
          <div className="mb-1 flex items-center justify-between text-xs text-navy-700">
            <span className="font-medium">{label}</span>
            <span className="text-muted-foreground">{value}</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-navy-50">
            <div className={`h-full rounded-full ${colorClass}`} style={{ width: `${(value / max) * 100}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function AdminAnalyticsPage() {
  const byType = Object.entries(groupCount(properties.map((p) => p.type))).sort((a, b) => b[1] - a[1]);
  const byCity = Object.entries(groupCount(properties.map((p) => p.city))).sort((a, b) => b[1] - a[1]);
  const byNeighborhood = Object.entries(groupCount(properties.map((p) => p.neighborhood)))
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);

  const totalViews = properties.reduce((sum, p) => sum + p.views, 0);
  const avgPrice = properties.reduce((sum, p) => sum + p.price, 0) / properties.length;
  const avgInvestmentScore = Math.round(
    properties.reduce((sum, p) => sum + p.investmentScore, 0) / properties.length
  );

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-navy-100 bg-white p-5 shadow-soft">
          <p className="text-xs text-muted-foreground">Total Property Views</p>
          <p className="mt-2 font-display text-2xl font-bold text-navy-950">{formatNumber(totalViews)}</p>
        </div>
        <div className="rounded-2xl border border-navy-100 bg-white p-5 shadow-soft">
          <p className="text-xs text-muted-foreground">Average Listing Price</p>
          <p className="mt-2 font-display text-2xl font-bold text-navy-950">{formatNaira(avgPrice, { compact: true })}</p>
        </div>
        <div className="rounded-2xl border border-navy-100 bg-white p-5 shadow-soft">
          <p className="text-xs text-muted-foreground">Avg. Investment Score</p>
          <p className="mt-2 font-display text-2xl font-bold text-navy-950">{avgInvestmentScore} / 100</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-soft">
          <h3 className="font-display text-base font-semibold text-navy-900">Listings by Property Type</h3>
          <div className="mt-5">
            <BarList data={byType} colorClass="gold-gradient" />
          </div>
        </div>
        <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-soft">
          <h3 className="font-display text-base font-semibold text-navy-900">Listings by City</h3>
          <div className="mt-5">
            <BarList data={byCity} colorClass="bg-navy-900" />
          </div>
        </div>
        <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-soft lg:col-span-2">
          <h3 className="font-display text-base font-semibold text-navy-900">Top Neighborhoods by Listing Count</h3>
          <div className="mt-5">
            <BarList data={byNeighborhood} colorClass="bg-royal-500" />
          </div>
        </div>
      </div>
    </div>
  );
}
