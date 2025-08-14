import { useState } from "react";
import {
    Home,
    Trophy,
    Users,
    BarChart3,
    Settings,
    Menu,
    X,
    Sparkles,
} from "lucide-react";
import { Link } from "react-router";

export default function Sidebar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0); // Default: Dashboard

    const menuItems = [
        { icon: Home, label: "Dashboard", to: "/" },
        { icon: Trophy, label: "Leaderboard", to: "/leaderboard" },
        { icon: Users, label: "Students", to: "/students" },
        { icon: BarChart3, label: "Analytics", to: "/analytics" },
        { icon: Settings, label: "Settings", to: "/settings" },
    ];

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    return (
        <>
            {/* Mobile menu button */}
            <button
                onClick={toggleMobileMenu}
                className="fixed top-4 left-4 z-50 p-2 bg-blue-500 text-white rounded-lg shadow-lg md:hidden"
            >
                {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            {/* Mobile overlay */}
            {isMobileMenuOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
                    onClick={toggleMobileMenu}
                />
            )}

            {/* Sidebar */}
            <div
                className={`fixed left-0 top-0 h-full w-64 bg-gray-50 shadow-lg transform transition-transform duration-300 ease-in-out z-40 md:translate-x-0 md:static md:shadow-none ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                <div className="flex flex-col h-full">
                    {/* Header */}
                    <div className="flex items-center gap-3 p-6 border-b border-gray-200">
                        <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center">
                            <Sparkles className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h1 className="text-lg font-semibold text-blue-500">
                                SpeakGenie
                            </h1>
                            <p className="text-sm text-gray-500">Admin Panel</p>
                        </div>
                    </div>

                    {/* Navigation Menu */}
                    <nav className="flex-1 px-4 py-6">
                        <ul className="space-y-2">
                            {menuItems.map((item, index) => {
                                const IconComponent = item.icon;
                                const isActive = index === activeIndex;
                                return (
                                    <Link key={index} to={item.to}>
                                        <button
                                            className={`w-full flex items-center gap-3 px-4 py-3 text-left rounded-lg transition-all duration-200 hover:bg-gray-100 ${isActive
                                                    ? "bg-blue-500 text-white hover:bg-blue-600"
                                                    : "text-gray-700 hover:text-gray-900"
                                                }`}
                                            onClick={() => {
                                                setActiveIndex(index);
                                                setIsMobileMenuOpen(false);
                                            }}
                                        >
                                            <IconComponent
                                                size={20}
                                                className={isActive ? "text-white" : "text-gray-500"}
                                            />
                                            <span className="font-medium">{item.label}</span>
                                        </button>
                                    </Link>
                                );
                            })}
                        </ul>
                    </nav>

                    {/* User Profile */}
                    <div className="mt-auto p-4 border-t border-gray-200">
                        <div className="flex items-center gap-3 p-3 bg-white rounded-lg shadow-sm">
                            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                                <span className="text-white font-semibold text-sm">S</span>
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-semibold text-gray-900 truncate">
                                    School Admin
                                </p>
                                <p className="text-xs text-gray-900 truncate">School Admin</p>
                                <p className="text-xs text-blue-500 font-semibold truncate">
                                    Greenwood Elementary
                                </p>
                            </div>
                            <button className="p-1 text-gray-400 hover:text-gray-600">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="24"
                                    height="24"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="lucide lucide-log-out-icon lucide-log-out"
                                >
                                    <path d="m16 17 5-5-5-5" />
                                    <path d="M21 12H9" />
                                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main content area spacer for desktop */}
            <div className="hidden md:block w-64 flex-shrink-0" />
        </>
    );
}
