// components/BookingsChart.jsx
import AnalyticsCard from "./AnalyticsCard";

const data = [30, 45, 65, 80, 95, 110, 125, 145];

export default function BookingsChart() {
  return (
    <AnalyticsCard title="Bookings vs Ticketing">
      <div className="flex items-end gap-3 h-36">
        {data.map((value, i) => (
          <div
            key={i}
            className="w-6 bg-green-500 rounded-sm"
            style={{ height: `${value}px` }}
          />
        ))}
      </div>
    </AnalyticsCard>
  );
}
