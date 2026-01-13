import Header from "../components/Header";
import Table from "../components/Table";
import Footer from "../components/Footer";

import StatusPill from "../components/StatusPill";

function Agents() {
  return (
    <div className="flex-1 bg-slate-50 min-h-screen dark:bg-slate-950">
      <Header />

      <div className="p-6">
        <h2 className="text-lg font-bold mb-4 pb-2 border-b border-gray-300 dark:text-gray-400 dark:border-slate-700">
          Travel Agents Management
        </h2>

        <input type="search" className="w-full sm:w-72 md:w-96 lg:w-[28rem] border border-gray-300 rounded-md p-2 mb-4 text-gray-800 bg-white  text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-400" placeholder="Search agents..."/>


        <Table
          columns={["Name", "Code", "Status", "Bookings", "Actions"]}
          data={[
            {
              name: "Riya Travels",
              code: "RIYA-001",
              status: <StatusPill status="ACTIVE"/>,
              bookings: "151",
              actions: (
                <button className="px-3 py-1 border border-gray-300 rounded text-sm">
                  Edit
                </button>
              ),
            },
             {
              name: "Elite Voyages",
              code: "ELTE-002",
              status: <StatusPill status="ACTIVE"/>,
              bookings: "89",
              actions: (
                <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-100">
                  Edit
                </button>
              ),
            },
             {
              name: "Global Wanderers",
              code: "GLWA-003",
              status: <StatusPill status="PENDING"/>,
              bookings: "34",
              actions: (
                <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-100">
                  Edit
                </button>
              ),
            },
             {
              name: "Nomad Expeditions",
              code: "NOMA-004",
              status: <StatusPill status="ACTIVE"/>,
              bookings: "212",
              actions: (
                <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-100">
                  Edit
                </button>
              ),
            },
             {
              name: "Skyline Journeys",
              code: "SKJO-005",
              status:<StatusPill status="SUSPENDED"/>,
              bookings: "67",
              actions: (
                <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-100">
                  Edit
                </button>
              ),
            }, {
              name: "Horizon Adventures",
              code: "HORA-006",
              status: <StatusPill status="ACTIVE"/>,
              bookings: "145",
              actions: (
                <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-100">
                  Edit
                </button>
              ),
            },
             {
              name: "Peak Explorers",
              code: "PEEX-007",
              status: <StatusPill status="ACTIVE"/>,
              bookings: "98",
              actions: (
                <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-100">
                  Edit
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

export default Agents;















































