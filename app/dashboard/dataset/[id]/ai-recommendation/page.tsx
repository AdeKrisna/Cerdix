"use client";

export default function AIRecommendationPage() {
  return (
    <div className="space-y-6">

      <div className="bg-white p-6 rounded-xl border shadow-sm">
        <h2 className="text-lg font-semibold mb-4">
          AI Recommendations
        </h2>

        <div className="space-y-4">

          <RecommendationCard
            title="Recommended Model: LSTM"
            description="Best for time-series forecasting with seasonal trends."
          />

          <RecommendationCard
            title="Suggested Feature Engineering"
            description="Add rolling average (7 days) & month index feature."
          />

          <RecommendationCard
            title="Anomaly Detection"
            description="Detected unusual spike in Q4 2023."
          />

        </div>

      </div>

    </div>
  );
}

function RecommendationCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="border p-4 rounded-lg hover:bg-gray-50 transition">
      <h3 className="font-medium text-gray-800">
        {title}
      </h3>
      <p className="text-gray-500 text-sm mt-2">
        {description}
      </p>
    </div>
  );
}
