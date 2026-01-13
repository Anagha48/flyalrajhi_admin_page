import Header from "../components/Header";
import Footer from "../components/Footer";

const Card = ({ title, description, buttonText, buttonColor }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 flex flex-col transform transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-lg dark:bg-slate-900">
      <h3 className="text-sm sm:text-base text-[var(--brand-green)] font-semibold">
        {title}
      </h3>

      <p className="text-xs sm:text-sm my-2 text-[var(--muted)] flex-1">
        {description}
      </p>

      <button className={`${buttonColor} self-start text-white text-sm px-4 py-2 rounded-lg transition hover:opacity-90`} >
        {buttonText}
      </button>
    </div>
  );
};

function Reports() {
  /* Card Data Array */
  const reportCards = [
    {
      title: "Monthly Revenue Report",
      description: "Generate PDF export for Q1 2026.",
      buttonText: "Export PDF",
      buttonColor: "bg-green-400",
    },
    {
      title: "Agent Performance",
      description: "Top agents by bookings: Riya (156), Nomad (212).",
      buttonText: "View Details",
      buttonColor: "bg-blue-400",
    },
    {
      title: "Error Summary",
      description: "0.4% error rate, 2 failures today.",
      buttonText: "Analyze",
      buttonColor: "bg-orange-400",
    },
  ];

  return (
    <div className="flex-1 bg-slate-50 min-h-screen dark:bg-slate-950" >
      <Header />

      {/* Page Content */}
      <div className="p-6">
        <h2 className="text-lg font-bold mb-4 pb-2 border-b border-gray-300 dark:border-slate-700 dark:text-gray-400">
          Reports & Analytics
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {reportCards.map((card, index) => (
            <Card
              key={index}
              title={card.title}
              description={card.description}
              buttonText={card.buttonText}
              buttonColor={card.buttonColor}
            />
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Reports;
