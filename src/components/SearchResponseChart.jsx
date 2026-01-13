// components/SearchResponseChart.jsx
import AnalyticsCard from "./AnalyticsCard";

export default function SearchResponseChart() {
  return (
    <AnalyticsCard title="Search Response Time (sec)">
      <svg viewBox="0 0 300 150" className="w-full h-36">
        
        {/* Horizontal grid lines (X-axis levels) */}
        <line x1="10" y1="40" x2="290" y2="40" stroke="#e5e7eb" strokeWidth="1" />
        <line x1="10" y1="85" x2="290" y2="85" stroke="#e5e7eb" strokeWidth="1" />
        <line x1="10" y1="130" x2="290" y2="130" stroke="#e5e7eb" strokeWidth="1" />

        {/* Line chart */}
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
