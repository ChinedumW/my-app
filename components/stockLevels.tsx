"use client";

type StockItem = {
  id: string;
  name: string;
  units: number;
  max: number;
};

const stock: StockItem[] = [
  { id: "1", name: "Product 1", units: 3, max: 20 },
  { id: "2", name: "Product 2", units: 18, max: 20 },
  { id: "3", name: "Product 3", units: 10, max: 20 },
  { id: "4", name: "Product 4", units: 19, max: 20 },
  { id: "5", name: "Product 5", units: 6, max: 20 },
];

function getColor(percent: number) {
  if (percent <= 25) return "bg-red-500";
  if (percent <= 50) return "bg-yellow-400";
  return "bg-green-500";
}

function getStatus(percent: number) {
  if (percent <= 25) return "Low stock";
  if (percent <= 50) return "Medium stock";
  return "In stock";
}

export default function StockLevels() {
  // 🔹 Sort low stock first
  const sorted = [...stock].sort((a, b) => a.units - b.units);

  return (
    <div className="bg-white rounded-xl shadow p-6 ">
      <h2 className="text-lg font-semibold mb-4 text-gray-900">Stock levels</h2>

      <ul className="space-y-4">
        {sorted.map((item) => {
          const percent = Math.round((item.units / item.max) * 100);

          return (
            <li key={item.id} className="rounded-lg p-3 bg-gray-50">
              {/* Top row */}
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-gray-900">{item.name}</span>
                <span className="text-sm text-gray-500">
                  {item.units}/{item.max}
                </span>
              </div>

              {/* Progress bar */}
              <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full ${getColor(percent)}`}
                  style={{ width: `${percent}%` }}
                />
              </div>

              {/* Status */}
              <div className="mt-1 text-xs text-gray-600">
                {getStatus(percent)}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
