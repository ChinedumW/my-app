"use client";

export default function EfficiencyCard({ value = 75 }: { value?: number }) {
  return (
    <div className="card bg-gray-10 shadow p-6 h-70 flex items-center justify-center">
      <h2 className="text-gray-900 font-bold mb-10 underline">Efficiency</h2>
      <div className="relative">
        <div
          className="radial-progress  bg-transparent text-black w-32 h-32"
          style={{ "--value": value } as React.CSSProperties}
          role="progressbar"
        />

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold  text-black">{value}%</span>
          <span className="text-sm text-black opacity-70">Efficiency</span>
        </div>
      </div>
      <ul className="mt-6 flex justify-center gap-6 flex-wrap text-xs text-gray-600">
        <li className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500"></span>
          In Stock (85%)
        </li>
        <li className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-yellow-400"></span>
          Low Stock (10%)
        </li>
        <li className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-red-500"></span>
          Out of Stock (5%)
        </li>
      </ul>
    </div>
  );
}
