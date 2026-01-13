import Header from "../components/Header";
import Footer from "../components/Footer";

const Card = ({ title, description, buttonText, buttonColor }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 transform transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-lg">
      <h3 className="text-lg font-semibold text-green-600 mb-2">
        {title}
      </h3>
      <p className="text-sm text-gray-600 mb-4">
        {description}
      </p>
      <button className={`${buttonColor} hover:${buttonColor.replace('500', '600').replace('600', '700')} text-white text-sm px-4 py-2 rounded-lg transition mt-auto`}>
        {buttonText}
      </button>
    </div>
  );
};

function Reports() {
  return (
    <div className="flex-1 bg-slate-50 min-h-screen">
      <Header />
      {/* Page Content */}
      <div className="p-6">
        <h2 className="text-lg font-bold mb-4 pb-2 border-b border-gray-300">
          Reports & Analytics
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          <Card
            title="Monthly Revenue Report"
            description="Generate PDF export for Q1 2026."
            buttonText="Export PDF"
            buttonColor="bg-green-600"
          />
          <Card
            title="Agent Performance"
            description="Top agents by bookings: Riya (156), Nomad (212)."
            buttonText="View Details"
            buttonColor="bg-blue-600"
          />
          <Card
            title="Error Summary"
            description="0.4% error rate, 2 failures today."
            buttonText="Analyze"
            buttonColor="bg-orange-500"
          />
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Reports;