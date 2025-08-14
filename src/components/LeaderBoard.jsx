import React, { useState } from "react";
import { Trophy, Medal, Search, Filter, Award, Flame } from "lucide-react";

export default function SchoolLeaderboard() {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedClass, setSelectedClass] = useState("All Classes");
    const [selectedPeriod, setSelectedPeriod] = useState("This Month");

    const topPerformers = [
        {
            name: "Ahan Kumar",
            class: "Class 8",
            points: 830,
            position: 1,
            avatar: "/api/placeholder/100/100",
            badge: "gold",
        },
        {
            name: "Hvff",
            class: "Class 7",
            points: 295,
            position: 2,
            avatar: "/api/placeholder/100/100",
            badge: "silver",
        },
        {
            name: "Flower Girl",
            class: "Class 6",
            points: 190,
            position: 3,
            avatar: "/api/placeholder/100/100",
            badge: "bronze",
        },
    ];

    const getBadgeIcon = (badge) => {
        switch (badge) {
            case "gold":
                return <Trophy className="w-6 h-6 text-yellow-500" />;
            case "silver":
                return <Medal className="w-6 h-6 text-gray-400" />;
            case "bronze":
                return <Award className="w-6 h-6 text-orange-600" />;
            default:
                return null;
        }
    };

    const getCardStyle = (position) => {
        switch (position) {
            case 1:
                return "bg-gradient-to-br from-yellow-400 to-yellow-500 text-white transform scale-110 z-10 shadow-2xl";
            case 2:
                return "bg-gradient-to-br from-gray-400 to-gray-500 text-white shadow-xl";
            case 3:
                return "bg-gradient-to-br from-orange-400 to-orange-500 text-white shadow-xl";
            default:
                return "bg-white text-gray-800 shadow-lg";
        }
    };

    const getAvatarBorder = (position) => {
        switch (position) {
            case 1:
                return "ring-4 ring-yellow-300";
            case 2:
                return "ring-4 ring-gray-300";
            case 3:
                return "ring-4 ring-orange-300";
            default:
                return "ring-2 ring-gray-200";
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                        <div className="bg-blue-500 p-3 rounded-full">
                            <Trophy className="w-8 h-8 text-white" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold text-gray-800">
                                School Leaderboard
                            </h1>
                            <p className="text-gray-600">
                                Celebrating our top performers and encouraging healthy
                                competition
                            </p>
                        </div>
                    </div>
                    <div className="text-sm text-gray-500">Updated: 12/08/2025</div>
                </div>

                {/* Champions Podium */}
                <div className="text-center mb-12">
                    <div className="flex items-center justify-center gap-2 mb-4">
                        <Trophy className="w-6 h-6 text-blue-500" />
                        <h2 className="text-2xl font-bold text-blue-600">
                            Champions Podium
                        </h2>
                        <Trophy className="w-6 h-6 text-blue-500" />
                    </div>
                    <p className="text-orange-600 font-medium mb-8">
                        This month's top 3 achievers
                    </p>

                    {/* Podium Display */}
                    <div className="flex items-end justify-center gap-4 mb-12">
                        {/* Second Place */}
                        <div className="relative">
                            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                                {getBadgeIcon("silver")}
                            </div>
                            <div
                                className={`rounded-2xl p-6 w-64 ${getCardStyle(2)} relative`}
                            >
                                <div className="flex flex-col items-center">
                                    <div
                                        className={`w-20 h-20 rounded-full bg-gray-300 mb-4 ${getAvatarBorder(2)} overflow-hidden`}
                                    >
                                        <img
                                            src="/api/placeholder/80/80"
                                            alt="Hvff"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <h3 className="font-bold text-lg mb-1">Hvff</h3>
                                    <p className="text-sm opacity-80 mb-3">Class 7</p>
                                    <div className="text-2xl font-bold">295 pts</div>
                                </div>
                            </div>
                        </div>

                        {/* First Place */}
                        <div className="relative">
                            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                                {getBadgeIcon("gold")}
                            </div>
                            <div
                                className={`rounded-2xl p-8 w-72 ${getCardStyle(1)} relative`}
                            >
                                <div className="flex flex-col items-center">
                                    <div
                                        className={`w-24 h-24 rounded-full bg-gray-300 mb-4 ${getAvatarBorder(1)} overflow-hidden`}
                                    >
                                        <img
                                            src="/api/placeholder/96/96"
                                            alt="Ahan Kumar"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <h3 className="font-bold text-xl mb-1">Ahan Kumar</h3>
                                    <p className="text-sm opacity-90 mb-3">Class 8</p>
                                    <div className="text-3xl font-bold mb-2">830 pts</div>
                                    <div className="flex items-center gap-2">
                                        <Trophy className="w-4 h-4" />
                                        <Flame className="w-4 h-4" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Third Place */}
                        <div className="relative">
                            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                                {getBadgeIcon("bronze")}
                            </div>
                            <div
                                className={`rounded-2xl p-6 w-64 ${getCardStyle(3)} relative`}
                            >
                                <div className="flex flex-col items-center">
                                    <div
                                        className={`w-20 h-20 rounded-full bg-gray-300 mb-4 ${getAvatarBorder(3)} overflow-hidden`}
                                    >
                                        <img
                                            src="/api/placeholder/80/80"
                                            alt="Flower Girl"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <h3 className="font-bold text-lg mb-1">Flower Girl</h3>
                                    <p className="text-sm opacity-80 mb-3">Class 6</p>
                                    <div className="text-2xl font-bold">190 pts</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Filters */}
                <div className="flex flex-col sm:flex-row gap-4 items-center justify-between mb-8">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Search students..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>

                    <div className="flex gap-4 items-center">
                        <select
                            value={selectedClass}
                            onChange={(e) => setSelectedClass(e.target.value)}
                            className="px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                        >
                            <option>All Classes</option>
                            <option>Class 6</option>
                            <option>Class 7</option>
                            <option>Class 8</option>
                            <option>Class 9</option>
                            <option>Class 10</option>
                        </select>

                        <select
                            value={selectedPeriod}
                            onChange={(e) => setSelectedPeriod(e.target.value)}
                            className="px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                        >
                            <option>This Month</option>
                            <option>Last Month</option>
                            <option>This Quarter</option>
                            <option>This Year</option>
                        </select>

                        <button className="flex items-center gap-2 px-4 py-3 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors">
                            <Filter className="w-5 h-5 text-gray-600" />
                            <span className="text-gray-700">More Filters</span>
                        </button>
                    </div>
                </div>

                {/* Complete Rankings */}
                <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
                    <div className="mb-6">
                        <h3 className="text-xl font-bold text-blue-500 mb-2">
                            Complete Rankings
                        </h3>
                        <p className="text-gray-600 text-sm">
                            All students ranked by points earned this month
                        </p>
                    </div>

                    <div className="space-y-3">
                        {/* Rankings List */}
                        <div className="flex items-center justify-between p-4 bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-xl border border-yellow-200">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 bg-yellow-500 text-white rounded-full flex items-center justify-center font-bold">
                                    1
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-yellow-400">
                                        <img
                                            src="/api/placeholder/48/48"
                                            alt="Ahan Kumar"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-800">Ahan Kumar</h4>
                                        <p className="text-sm text-gray-600">Class 8</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-1 ml-4">
                                    <Trophy className="w-4 h-4 text-yellow-500" />
                                    <Flame className="w-4 h-4 text-orange-500" />
                                </div>
                            </div>
                            <div className="flex items-center gap-6">
                                <div className="text-right">
                                    <div className="font-bold text-lg text-yellow-600">830</div>
                                    <div className="text-xs text-gray-600">points</div>
                                </div>
                                <div className="text-right">
                                    <div className="font-bold text-green-600">96%</div>
                                    <div className="text-xs text-gray-600">15</div>
                                </div>
                                <button className="px-3 py-1 text-xs border border-gray-300 rounded-md hover:bg-gray-50 transition-colors">
                                    👁 View
                                </button>
                            </div>
                        </div>

                        <div className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl border border-gray-200">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 bg-gray-500 text-white rounded-full flex items-center justify-center font-bold">
                                    2
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">
                                        HV
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-800">Hvff</h4>
                                        <p className="text-sm text-gray-600">Class 7</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-1 ml-4">
                                    <Medal className="w-4 h-4 text-gray-400" />
                                    <div className="w-4 h-4 bg-yellow-400 rounded"></div>
                                </div>
                            </div>
                            <div className="flex items-center gap-6">
                                <div className="text-right">
                                    <div className="font-bold text-lg text-gray-600">295</div>
                                    <div className="text-xs text-gray-600">points</div>
                                </div>
                                <div className="text-right">
                                    <div className="font-bold text-green-600">94%</div>
                                    <div className="text-xs text-gray-600">12</div>
                                </div>
                                <button className="px-3 py-1 text-xs border border-gray-300 rounded-md hover:bg-gray-50 transition-colors">
                                    👁 View
                                </button>
                            </div>
                        </div>

                        <div className="flex items-center justify-between p-4 bg-gradient-to-r from-orange-50 to-orange-100 rounded-xl border border-orange-200">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold">
                                    3
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-orange-400">
                                        <img
                                            src="/api/placeholder/48/48"
                                            alt="Flower Girl"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-800">Flower Girl</h4>
                                        <p className="text-sm text-gray-600">Class 6</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-1 ml-4">
                                    <Award className="w-4 h-4 text-orange-600" />
                                    <div className="w-4 h-4 bg-pink-400 rounded-full"></div>
                                </div>
                            </div>
                            <div className="flex items-center gap-6">
                                <div className="text-right">
                                    <div className="font-bold text-lg text-orange-600">190</div>
                                    <div className="text-xs text-gray-600">points</div>
                                </div>
                                <div className="text-right">
                                    <div className="font-bold text-green-600">93%</div>
                                    <div className="text-xs text-gray-600">8</div>
                                </div>
                                <button className="px-3 py-1 text-xs border border-gray-300 rounded-md hover:bg-gray-50 transition-colors">
                                    👁 View
                                </button>
                            </div>
                        </div>

                        {/* Rest of the rankings */}
                        {[
                            {
                                rank: 4,
                                name: "12 June Child Test",
                                class: "Class 5",
                                points: 165,
                                percentage: 92,
                                lessons: 6,
                                avatar: "/api/placeholder/48/48",
                            },
                            {
                                rank: 5,
                                name: "Hcdff",
                                class: "Class 4",
                                points: 160,
                                percentage: 91,
                                lessons: 5,
                                avatar: "/api/placeholder/48/48",
                            },
                            {
                                rank: 6,
                                name: "Eva",
                                class: "Class 3",
                                points: 145,
                                percentage: 90,
                                lessons: 4,
                                avatar: "/api/placeholder/48/48",
                            },
                            {
                                rank: 11,
                                name: "Alex Thompson",
                                class: "Class 7",
                                points: 118,
                                percentage: 86,
                                lessons: 3,
                                avatar: "/api/placeholder/48/48",
                            },
                            {
                                rank: 12,
                                name: "Maya Singh",
                                class: "Class 6",
                                points: 115,
                                percentage: 84,
                                lessons: 2,
                                avatar: "/api/placeholder/48/48",
                            },
                        ].map((student, index) => (
                            <div
                                key={student.rank}
                                className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">
                                        #{student.rank}
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-gray-300">
                                            <img
                                                src={student.avatar}
                                                alt={student.name}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-gray-800">
                                                {student.name}
                                            </h4>
                                            <p className="text-sm text-gray-600">{student.class}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-1 ml-4">
                                        {index < 3 && (
                                            <div className="w-4 h-4 bg-yellow-400 rounded"></div>
                                        )}
                                        <div className="w-4 h-4 bg-orange-400 rounded"></div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-6">
                                    <div className="text-right">
                                        <div className="font-bold text-lg text-orange-600">
                                            {student.points}
                                        </div>
                                        <div className="text-xs text-gray-600">points</div>
                                    </div>
                                    <div className="text-right">
                                        <div className="font-bold text-green-600">
                                            {student.percentage}%
                                        </div>
                                        <div className="text-xs text-gray-600">
                                            {student.lessons}
                                        </div>
                                    </div>
                                    <button className="px-3 py-1 text-xs border border-gray-300 rounded-md hover:bg-gray-50 transition-colors">
                                        👁 View
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Statistics Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="bg-white rounded-2xl p-6 text-center shadow-lg">
                        <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Trophy className="w-6 h-6 text-yellow-600" />
                        </div>
                        <div className="text-gray-600 text-sm mb-1">Current Champion</div>
                        <div className="font-bold text-gray-800 mb-2">Ahan Kumar</div>
                        <div className="text-2xl font-bold text-yellow-600">830 points</div>
                    </div>

                    <div className="bg-white rounded-2xl p-6 text-center shadow-lg">
                        <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Flame className="w-6 h-6 text-orange-600" />
                        </div>
                        <div className="text-gray-600 text-sm mb-1">Longest Streak</div>
                        <div className="font-bold text-gray-800 mb-2">Ahan Kumar</div>
                        <div className="text-2xl font-bold text-orange-600">15 days</div>
                    </div>

                    <div className="bg-white rounded-2xl p-6 text-center shadow-lg">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <div className="w-6 h-6 bg-blue-600 rounded transform rotate-12"></div>
                        </div>
                        <div className="text-gray-600 text-sm mb-1">Most Active</div>
                        <div className="font-bold text-gray-800 mb-2">Ahan Kumar</div>
                        <div className="text-2xl font-bold text-blue-600">68 lessons</div>
                    </div>

                    <div className="bg-white rounded-2xl p-6 text-center shadow-lg">
                        <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center">
                                <div className="w-3 h-3 bg-white rounded-full"></div>
                            </div>
                        </div>
                        <div className="text-gray-600 text-sm mb-1">Highest Accuracy</div>
                        <div className="font-bold text-gray-800 mb-2">Ahan Kumar</div>
                        <div className="text-2xl font-bold text-green-600">96%</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
