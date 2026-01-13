import Header from "../components/Header";
import Table from "../components/Table";
import Footer from "../components/Footer";

import StatusPill from "../components/StatusPill";

function Bookings() {
  return (
    <div className="flex-1 bg-slate-50 min-h-screen dark:bg-slate-950">
      <Header />

      <div className="p-6">
        <h2 className="text-lg font-bold mb-4 pb-2 border-b border-gray-300 dark:text-gray-400 dark:border-slate-700">
          Bookings Overview
        </h2>
         <input type="search" className="w-full sm:w-72 md:w-96 lg:w-[28rem] border border-gray-300 rounded-md p-2 mb-4 text-gray-800 bg-white  text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-400" placeholder="Search bookings..." />

        <Table
          columns={["PNR", "Agent", "Status", "Amount", "Date", "Actions"]}
          data={[
            {
              pnr: "X7Y9QK",
              agent: "Riya",
              status: <StatusPill status="TICKETED"/>,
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
              status: <StatusPill status="PNR"/>,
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
              status: <StatusPill status="CONFIRMED"/>,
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
              status: <StatusPill status="FAILED"/>,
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
              status: <StatusPill status="PENDING"/>,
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
