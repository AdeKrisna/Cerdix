"use client";

import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { useEffect, useState } from "react";

interface Dataset {
  id: string;
  name: string;
  size: string;
  createdAt: string;
}

export default function DatasetLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const params = useParams();
  const pathname = usePathname();
  const [dataset, setDataset] = useState<Dataset | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("cerdix_datasets");
    if (!stored) return;

    const datasets: Dataset[] = JSON.parse(stored);
    const found = datasets.find((d) => d.id === params.id);
    if (found) setDataset(found);
  }, [params.id]);

  const basePath = `/dashboard/datasets/${params.id}`;

  const tabs = [
    { name: "Overview", href: basePath },
    { name: "Preprocessing", href: `${basePath}/preprocessing` },
    { name: "AI Recommendation", href: `${basePath}/ai-recommendation` },
    { name: "Forecast", href: `${basePath}/forecast` },
    { name: "Insight", href: `${basePath}/insight` },
  ];

  return (
    <div className="space-y-6">

      {/* Dataset Header */}
      {dataset && (
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            {dataset.name}
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            {dataset.size} •{" "}
            {new Date(dataset.createdAt).toLocaleDateString()}
          </p>
        </div>
      )}

      {/* Tabs Navigation */}
      <div className="border-b">
        <nav className="flex space-x-6">
          {tabs.map((tab) => {
            const isActive =
              pathname === tab.href;

            return (
              <Link
                key={tab.name}
                href={tab.href}
                className={`pb-3 text-sm font-medium transition ${
                  isActive
                    ? "border-b-2 border-blue-600 text-blue-600"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab.name}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Page Content */}
      <div>{children}</div>

    </div>
  );
}
