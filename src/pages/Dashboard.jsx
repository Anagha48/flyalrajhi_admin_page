import Header from "../components/Header";
import KpiCard from "../components/KpiCard";
import Table from "../components/Table";
import Footer from "../components/Footer";

import StatusPill from "../components/StatusPill";

import PerformanceAnalytics from "../components/PerformanceAnalytics";

function Dashboard() {
  return (
    <div className="flex-1 bg-slate-50 min-h-screen dark:bg-slate-950">
      <Header />
      <div className="p-6">
        <KpiCard />

        {/* Tables */}
        <div className="section mb-10">
          <h2 className="text-lg mb-4 pb-2 border-b border-gray-300 font-bold dark:text-gray-400 dark:border-slate-700">
            Quick Views
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Table 
              title="Recent Bookings"
              searchPlaceholder="Search bookings..."
              showSearch={true}
              columns={["PNR", "Status", "Amount", "Agent"]}
              data={[
                {
                  pnr: "X7Y9QK",
                  status: <StatusPill status="TICKETED"/>,
                  amount: "SAR 845",
                  agent: "Riya",
                },
                {
                  pnr: "A9L2QW",
                  status: <StatusPill status="PNR"/>,
                  amount: "SAR 640",
                  agent: "Elite",
                },
                {
                  pnr: "B4M7RS",
                  status: <StatusPill status="CONFIRMED"/>,
                  amount: "SAR 1,120",
                  agent: "Global",
                },
                {
                  pnr: "C8N3TP",
                  status: <StatusPill status="FAILED"/>,
                  amount: "SAR 0",
                  agent: "Voyage",
                },
                {
                  pnr: "D2P6UV",
                  status: <StatusPill status="PENDING"/>,
                  amount: "SAR 950",
                  agent: "Nomad",
                },
                {
                  pnr: "X7Y9QK",
                  status: <StatusPill status="TICKETED"/>,
                  amount: "SAR 845",
                  agent: "Riya",
                },
              ]}
              rowsPerPage={5}
            />

            <Table
              title="Latest API Calls"
              searchPlaceholder="Search API calls..."
              showSearch={true}
              columns={["Endpoint", "Status", "Time", "Agent"]}
              data={[
                {
                  endpoint: "/flights/search",
                  status: <StatusPill status="200"/>,
                  time: "1.8s",
                  agent: "Riya",
                },
                {
                  endpoint: "/bookings/create",
                  status: <StatusPill status="201"/>,
                  time: "2.9s",
                  agent: "Elite",
                },
                {
                  endpoint: "/tickets/issue",
                  status: <StatusPill status="200"/>,
                  time: "3.1s",
                  agent: "Global",
                },
                {
                  endpoint: "/flights/search",
                  status: <StatusPill status="500"/>,
                  time: "0.5s",
                  agent: "Voyage",
                },
                {
                  endpoint: "/bookings/status",
                  status: <StatusPill status="200"/>,
                  time: "1.2s",
                  agent: "Nomad",
                },
              ]}
              rowsPerPage={5}
            />
          </div>
        </div>
        <PerformanceAnalytics />
      </div>
      <Footer />
    </div>
  );
}

export default Dashboard;
