"use client";

import { useState } from "react";

export default function PreprocessingPage() {
  const [steps, setSteps] = useState({
    missingValues: true,
    removeDuplicates: true,
    normalizeData: false,
  });

  return (
    <div className="space-y-6">

      <div className="bg-white p-6 rounded-xl border shadow-sm">
        <h2 className="text-lg font-semibold mb-4">
          Data Cleaning Options
        </h2>

        <div className="space-y-4">

          <Checkbox
            label="Handle Missing Values"
            checked={steps.missingValues}
            onChange={() =>
              setSteps({ ...steps, missingValues: !steps.missingValues })
            }
          />

          <Checkbox
            label="Remove Duplicate Rows"
            checked={steps.removeDuplicates}
            onChange={() =>
              setSteps({ ...steps, removeDuplicates: !steps.removeDuplicates })
            }
          />

          <Checkbox
            label="Normalize Numerical Data"
            checked={steps.normalizeData}
            onChange={() =>
              setSteps({ ...steps, normalizeData: !steps.normalizeData })
            }
          />

        </div>

        <button className="mt-6 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
          Run Preprocessing
        </button>
      </div>

    </div>
  );
}

function Checkbox({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex items-center space-x-3 cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="w-4 h-4"
      />
      <span className="text-gray-700">{label}</span>
    </label>
  );
}
