"use client";

export default function InsightPage() {
  return (
    <div className="space-y-6">

      <div className="bg-white p-6 rounded-xl border shadow-sm">
        <h2 className="text-lg font-semibold mb-4">
          Business Insights
        </h2>

        <ul className="space-y-3 text-gray-700">

          <li>
            📈 Sales trend increasing 12% month-over-month.
          </li>

          <li>
            ⚠ Demand volatility detected in weekend periods.
          </li>

          <li>
            💡 AI suggests increasing inventory before Q4 peak.
          </li>

        </ul>

      </div>

    </div>
  );
}
