"use client";

import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  ArcElement,
  Tooltip,
} from "chart.js";
import { Line, Doughnut } from "react-chartjs-2";

ChartJS.register(
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  ArcElement,
  Tooltip
);

export default function DashboardCharts() {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6">
      {/* Line Chart */}
      <div className="card  shadow p-4 h-60 min-w-0">
        <h2 className="font-semibold mb-2 text-black ">
          New products per week
        </h2>
        <Line
          data={{
            labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
            datasets: [
              {
                data: [1, 3, 2, 4, 3, 5, 2],
                borderColor: "#7c3aed",
                backgroundColor: "rgba(124,58,237,0.15)",
                fill: true,
                tension: 0.4,
              },
            ],
          }}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
          }}
        />
      </div>

      {/* Donut Chart */}
      {/* <div className="card bg-base-200 shadow p-4 h-64 min-w-0 flex items-center justify-center">
        <Doughnut
          data={{
            datasets: [{
              data: [67,23,10],
              backgroundColor: ['#7c3aed','#c4b5fd','#e5e7eb'],
              borderWidth: 0
            }]
          }}
          options={{ cutout: '70%' }}
        />
      </div> */}
    </div>
  );
}
