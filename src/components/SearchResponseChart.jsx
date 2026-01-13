// components/SearchResponseChart.jsx
import AnalyticsCard from "./AnalyticsCard";

export default function SearchResponseChart() {
  return (
    <AnalyticsCard title="Search Response Time (sec)">
      <svg viewBox="0 0 300 150" className="w-full h-36">
        <polyline
          fill="none"
          stroke="#22c55e"
          strokeWidth="3"
          points="10,30 70,55 130,70 190,85 250,100"
        />
      </svg>
    </AnalyticsCard>
  );
}
