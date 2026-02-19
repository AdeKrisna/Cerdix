"use client";

import { useState } from "react";

export default function ForecastPage() {
  const [horizon, setHorizon] = useState(30);

  return (
    <div className="space-y-6">

      <div className="bg-white p-6 rounded-xl border shadow-sm">
        <h2 className="text-lg font-semibold mb-4">
          Forecast Settings
        </h2>

        <div className="space-y-4">

          <div>
            <label className="text-sm text-gray-600">
              Forecast Horizon (days)
            </label>
            <input
              type="number"
              value={horizon}
              onChange={(e) => setHorizon(Number(e.target.value))}
              className="mt-1 w-full border rounded-lg p-2"
            />
          </div>

          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            Generate Forecast
          </button>

        </div>
      </div>

      <div className="bg-white p-6 rounded-xl border shadow-sm">
        <h3 className="font-medium mb-3">
          Forecast Result
        </h3>

        <div className="h-48 flex items-center justify-center text-gray-400 border rounded-lg">
          Forecast chart will appear here
        </div>
      </div>

    </div>
  );
}
