import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar"
import Dashboard from "./pages/Dashboard";
import Agents from "./pages/Agents";
import Bookings from "./pages/Bookings";
import ApiLogs from "./pages/ApiLogs";
import Reports from "./pages/Reports";



function App() {
  return (
    <BrowserRouter>
      <div className="flex bg-slate-50 dark:bg-slate-950 min-h-screen">
        <Sidebar />
        <main className="flex-1 bg-slate-50 min-h-screen">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/agents" element={<Agents />} />
            <Route path="/bookings" element={<Bookings />} />
            <Route path="/api-logs" element={<ApiLogs />} />
            <Route path="/reports" element={<Reports />} />
          </Routes>
        </main>
        
      </div>

    </BrowserRouter>
    
  )
}

export default App
