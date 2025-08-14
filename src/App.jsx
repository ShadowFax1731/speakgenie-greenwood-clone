import { BrowserRouter, Routes, Route } from "react-router";
import Sidebar from "./components/Sidebar";
import Settings from "./components/Settings";
import Dashboard from "./components/Dashboard";
import Analytics from "./components/Analytics";
import LeaderBoard from "./components/LeaderBoard";
import Students from "./components/Students";

function App() {
    return (
        <>
            <div className="flex">
                <BrowserRouter>
                    <Sidebar />
                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/analytics" element={<Analytics />} />
                        <Route path="/leaderboard" element={<LeaderBoard />} />
                        <Route path="/students" element={<Students />} />
                        <Route path="/settings" element={<Settings />} />
                    </Routes>
                </BrowserRouter>
            </div>
        </>
    );
}

export default App;
