// components/PerformanceAnalytics.jsx
import React from "react";
import SearchResponseChart from "./SearchResponseChart";
import BookingsChart from "./BookingsChart";
import ApiUsageChart from "./ApiUsageChart";

export default function PerformanceAnalytics() {
  return (
    <div className=" dark:text-gray-400 ">
      <h2 className="text-lg font-semibold mb-6 border-b border-gray-300 pb-3 dark:border-slate-700">
        Performance & Usage Analytics
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SearchResponseChart />
        <BookingsChart />
        <ApiUsageChart />
      </div>
    </div>
  );
}
