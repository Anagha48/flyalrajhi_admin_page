// components/ApiUsageChart.jsx
import AnalyticsCard from "./AnalyticsCard";

const data = [40, 60, 75, 85, 95, 105, 115, 125];

export default function ApiUsageChart() {
  return (
    <AnalyticsCard title="API Usage Trends">
      <div className="flex items-end gap-3 h-36">
        {data.map((value, i) => (
          <div
            key={i}
            className="w-6 bg-blue-500 rounded-sm"
            style={{ height: `${value}px` }}
          />
        ))}
      </div>
    </AnalyticsCard>
  );
}
