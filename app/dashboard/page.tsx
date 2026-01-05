'use client';

import { useState } from 'react';
import { Menu } from 'lucide-react';

import Sidebar from '@/components/sidebar';
import DashboardCharts from '@/components/DashboardCharts';
import EfficiencyCard from '@/components/EfficiencyCard';
import StockLevels from '@/components/stockLevels';

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar
        currentPath="/dashboard"
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main content */}
      <main className="p-4 sm:p-6 lg:ml-64 lg:p-8">
        {/* Mobile header */}
        <div className="flex items-center gap-4 mb-6 lg:hidden">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-md bg-white shadow border"
          >
            <Menu className="w-5 h-5" />
          </button>

          <h1 className="text-lg font-semibold text-gray-900">
            Dashboard
          </h1>
        </div>

        {/* Desktop header */}
        <div className="hidden lg:block mb-8">
          <h1 className="text-2xl font-semibold text-gray-900">
            Dashboard
          </h1>
          <p className="text-sm text-gray-500">
            Welcome back, here is an overview of your inventory
          </p>
        </div>

        {/* Dashboard grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Key Metrics */}
          <div className="rounded-lg border shadow-xl w-full p-6">
            <h2 className="text-lg font-bold mb-6">Key Metrics</h2>

            <div className="grid grid-cols-3 gap-6 text-center">
              <div>
                <h1 className="text-xl font-bold text-gray-900">24</h1>
                <p className="text-xs text-gray-600 font-bold">
                  Total Products
                </p>
              </div>

              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  $14730
                </h1>
                <p className="text-xs text-gray-600 font-bold">
                  Total Value
                </p>
              </div>

              <div>
                <h1 className="text-xl font-bold text-gray-900">8</h1>
                <p className="text-xs text-gray-600 font-bold">
                  Line Stack
                </p>
              </div>
            </div>
          </div>

          {/* Charts */}
          <div className="rounded-lg border shadow-2xl w-full">
            <DashboardCharts />
          </div>

          {/* Stock Levels */}
          <div className="rounded-lg border shadow-2xl w-full">
            <StockLevels />
          </div>

          {/* Efficiency */}
          <div className="rounded-lg border shadow-2xl w-full h-fit">
            <EfficiencyCard />
          </div>
        </div>
      </main>
    </div>
  );
}
