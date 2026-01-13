import Header from "../components/Header";
import Table from "../components/Table";
import Footer from "../components/Footer";

function ApiLogs() {
  return (
    <div className="flex-1 bg-slate-50 min-h-screen dark:bg-slate-950">
      <Header />

      <div className="p-6">
        <h2 className="text-lg font-bold mb-4 pb-2 border-b border-gray-300 dark:text-gray-400 dark:border-slate-700">
          API Logs
        </h2>

        <input type="search" className="w-full sm:w-72 md:w-96 lg:w-[28rem] border border-gray-300 rounded-md p-2 mb-4 text-gray-800 bg-white  text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-400" placeholder="Search logs..." />

        <Table
          columns={["Time", "Endpoint", "Latency", "Status", "Agent"]}
          data={[
            {
              time: "09:45",
              endpoint: "/flights/search",
              latency: "1.9s",
              status: (
                <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-700">
                  200
                </span>
              ),
              agent: "Riya",
            },
            {
              time: "10:01",
              endpoint: "/search",
              latency: "2.2s",
              status: (
                <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-700">
                  200
                </span>
              ),
              agent: "Elite",
            },
            {
              time: "10:15",
              endpoint: "/bookings/create",
              latency: "3.0s",
              status: (
                <span className="px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-700">
                  201
                </span>
              ),
              agent: "Global",
            },
            {
              time: "10:28",
              endpoint: "/tickets/issue",
              latency: "2.7s",
              status: (
                <span className="px-2 py-1 rounded-full text-xs bg-red-100 text-red-700">
                  500
                </span>
              ),
              agent: "Nomad",
            },
            {
              time: "10:35",
              endpoint: "/flights/avail",
              latency: "1.5s",
              status: (
                <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-700">
                  200
                </span>
              ),
              agent: "Skyline",
            },
            {
              time: "10:42",
              endpoint: "/bookings/status",
              latency: "1.1s",
              status: (
                <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-700">
                  200
                </span>
              ),
              agent: "Horizon",
            },
            {
              time: "10:50",
              endpoint: "/search",
              latency: "2.4s",
              status: (
                <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-700">
                  200
                </span>
              ),
              agent: "Peak",
            },
          ]}
          rowsPerPage={7}
        />
      </div>
      <Footer />

    </div>
  );
}

export default ApiLogs;
