// components/AnalyticsCard.jsx
export default function AnalyticsCard({ title, children }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 dark:bg-slate-900 transform transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-lg">
      <h3 className="text-sm font-semibold text-green-600 mb-4">
        {title}
      </h3>
      {children}
    </div>
  );
}
