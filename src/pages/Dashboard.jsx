import Header from "../components/Header";
import KpiCard from "../components/KpiCard";
import Table from "../components/Table";
import Footer from "../components/footer";

import PerformanceAnalytics from "../components/PerformanceAnalytics";

function Dashboard() {
  return (
    <div className="flex-1 bg-slate-50 min-h-screen">
      <Header />
      <div className="p-6">
        <KpiCard/>

        {/* Tables */}
        <div className="section mb-10">
            <h2 className="text-lg mb-4 pb-2 border-b border-gray-300 font-bold">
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
                status:(
                <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-700">TICKETED</span>
              ),
                amount: "SAR 845",
                agent: "Riya",
              },
              {
                pnr: "A9L2QW",
                status: (
                <span className="px-2 py-1 rounded-full text-xs bg-orange-100 text-orange-700">
                  PNR
                </span>
              ),
                amount: "SAR 640",
                agent: "Elite",
              },
              {
                pnr: "B4M7RS",
                status: (
                <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-700">CONFIRMED</span>
              ),
                amount: "SAR 1,120",
                agent: "Global",
              },
              {
                pnr: "C8N3TP",
                status: (
                <span className="px-2 py-1 rounded-full text-xs bg-red-100 text-red-700">
                  FAILED
                </span>
              ),
                amount: "SAR 0",
                agent: "Voyage",
              },
              {
                pnr: "D2P6UV",
                status: (
                <span className="px-2 py-1 rounded-full text-xs bg-orange-100 text-orange-700">
                  PENDING
                </span>
              ),
                amount: "SAR 950",
                agent: "Nomad",
              },
              {
                pnr: "X7Y9QK",
                status: (
                <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-700">
                  TICKETED
                </span>
              ),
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
                status: "200",
                time: "1.8s",
                agent: "Riya",
              },
              {
                endpoint: "/bookings/create",
                status: "201",
                time: "2.9s",
                agent: "Elite",
              },
              {
                endpoint: "/tickets/issue",
                status: "200",
                time: "3.1s",
                agent: "Global",
              },
              {
                endpoint: "/flights/search",
                status: "500",
                time: "0.5s",
                agent: "Voyage",
              },
              {
                endpoint: "/bookings/status",
                status: "200",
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
      <Footer/>
    </div>
  );
}

export default Dashboard;
