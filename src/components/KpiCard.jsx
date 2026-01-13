const kpiData = [
  {
    title: "Active Agents",
    value: "12",
    sub: "+2 from last week",
    trend: "positive",
  },
  {
    title: "Avg Search Time",
    value: "2.1 sec",
    sub: "-0.2 sec",
    trend: "negative",
  },
  {
    title: "Bookings Today",
    value: "47",
    sub: "+15%",
    trend: "positive",
  },
  {
    title: "Ticket Success Rate",
    value: "99.2%",
    sub: "Up",
    trend: "positive",
  },
  {
    title: "Revenue Today",
    value: "SAR 24,500",
    sub: "+12%",
    trend: "positive",
  },
];

function KpiCard() {
  return (
    <div className="section mb-10">
      <h2 className="text-lg mb-4 pb-2 mt-4 border-b border-gray-300 font-bold dark:text-gray-400 dark:border-slate-700">
        Key Performance Indicators
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-4">
        {kpiData.map((item, index) => (
          <div key={index} className="bg-white rounded-xl shadow-md p-4 sm:p-5 transform transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-lg dark:bg-slate-900">
            <h3 className="text-sm sm:text-base text-[var(--brand-green)] font-semibold">
              {item.title}
            </h3>

            <p className="text-xs sm:text-sm font-bold my-2 text-[var(--muted)] dark:text-gray-400">
              {item.value}
            </p>

            <span className={`inline-block text-xs px-2 py-1 rounded-full font-semibold
                ${
                  item.trend === "positive"
                    ? "bg-green-100 text-green-700"
                    : "bg-blue-100 text-blue-900"
                }`}>
              {item.sub}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default KpiCard;