import Sidebar from "./components/Sidebar";
import Settings from "./components/Settings";

function App() {
    return (
        <>
            <div className="flex">
                <Sidebar />
                <Settings />
            </div>
        </>
    );
}

export default App;
