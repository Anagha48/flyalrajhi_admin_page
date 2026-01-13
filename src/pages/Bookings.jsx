import Header from "../components/Header";
import Table from "../components/Table";
import Footer from "../components/footer";
function Bookings() {
  return (
    <div className="flex-1 bg-slate-50 min-h-screen">
      <Header />

      <div className="p-6">
        <h2 className="text-lg font-bold mb-4 pb-2 border-b border-gray-300">
          Bookings Overview
        </h2>
         <input type="search" className="w-full sm:w-72 md:w-96 lg:w-[28rem] border border-gray-300 rounded-md p-2 mb-4 text-gray-800 bg-white  text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-400" placeholder="Search bookings..." />

        <Table
          columns={["PNR", "Agent", "Status", "Amount", "Date", "Actions"]}
          data={[
            {
              pnr: "X7Y9QK",
              agent: "Riya",
              status: (
                <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-700">
                  TICKETED
                </span>
              ),
              amount: "SAR 845",
              date: "2026-01-05",
              actions: (
                <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-100">
                  View
                </button>
              ),
            },
            {
              pnr: "A9L2QW",
              agent: "Elite",
              status: (
                <span className="px-2 py-1 rounded-full text-xs bg-yellow-100 text-yellow-700">
                  PNR
                </span>
              ),
              amount: "SAR 640",
              date: "2026-01-05",
              actions: (
                <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-100">
                  View
                </button>
              ),
            },
            {
              pnr: "B4M7RS",
              agent: "Global",
              status: (
                <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-700">
                  CONFIRMED
                </span>
              ),
              amount: "SAR 1,120",
              date: "2026-01-06",
              actions: (
                <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-100">
                  View
                </button>
              ),
            },
            {
              pnr: "C8N3TP",
              agent: "Nomad",
              status: (
                <span className="px-2 py-1 rounded-full text-xs bg-red-100 text-red-700">
                  FAILED
                </span>
              ),
              amount: "SAR 0",
              date: "2026-01-06",
              actions: (
                <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-100">
                  View
                </button>
              ),
            },
            {
              pnr: "D2P6UV",
              agent: "Skyline",
              status: (
                <span className="px-2 py-1 rounded-full text-xs bg-orange-100 text-orange-700">
                  PENDING
                </span>
              ),
              amount: "SAR 950",
              date: "2026-01-05",
              actions: (
                <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-100">
                  View
                </button>
              ),
            },
          ]}
          rowsPerPage={5}
        />
      </div>

      <Footer/>
    </div>
  );
}

export default Bookings;
