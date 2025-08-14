import { useState } from "react";
import { Search, Filter } from "lucide-react";

const leaderboardData = {
    champions: [
        { rank: 2, name: "Hvff", class: "7", points: 295, img: "/hvff.png" },
        { rank: 1, name: "Ahan Kumar", class: "8", points: 830, img: "/ahan.png" },
        {
            rank: 3,
            name: "Flower Girl",
            class: "6",
            points: 190,
            img: "/flower.png",
        },
    ],
    rankings: [
        { rank: 1, name: "Ahan Kumar", class: "8", points: 830, accuracy: 96 },
        { rank: 2, name: "Hvff", class: "7", points: 295, accuracy: 92 },
        { rank: 3, name: "Flower Girl", class: "6", points: 190, accuracy: 83 },
        {
            rank: 4,
            name: "12 June Child Test",
            class: "5",
            points: 165,
            accuracy: 89,
        },
        { rank: 5, name: "Hctuff", class: "4", points: 160, accuracy: 87 },
        { rank: 6, name: "Eva", class: "3", points: 145, accuracy: 80 },
        { rank: 11, name: "Alex Thompson", class: "7", points: 118, accuracy: 79 },
        { rank: 12, name: "Maya Singh", class: "5", points: 115, accuracy: 86 },
    ],
    stats: [
        { label: "Current Champion", value: "830 points" },
        { label: "Longest Streak", value: "15 days" },
        { label: "Most Active", value: "68 lessons" },
        { label: "Highest Accuracy", value: "96%" },
    ],
};

export default function Leaderboard() {
    const [search, setSearch] = useState("");

    const filteredRankings = leaderboardData.rankings.filter((r) =>
        r.name.toLowerCase().includes(search.toLowerCase()),
    );

    return (
        <div className="p-4 max-w-5xl mx-auto font-sans">
            {/* Header */}
            <div className="flex justify-between items-center mb-4">
                <h1 className="text-xl font-bold flex items-center gap-2">
                    🏆 School Leaderboard
                </h1>
                <p className="text-gray-500 text-sm">Updated: 12/08/2025</p>
            </div>

            {/* Champions Podium */}
            <div className="bg-white p-6 rounded-xl shadow mb-6">
                <h2 className="text-center font-semibold mb-4">
                    👑 Champions Podium
                    <span className="text-gray-500 text-sm block">
                        This month's top 3 achievers
                    </span>
                </h2>
                <div className="flex justify-center items-end gap-8">
                    {/* Silver */}
                    <div
                        className="flex flex-col items-center"
                        style={{ transform: "translateY(20px)" }}
                    >
                        <div className="w-20 h-20 rounded-full border-4 border-gray-400 shadow-md flex items-center justify-center bg-gray-100">
                            <img
                                src={leaderboardData.champions[0].img}
                                alt=""
                                className="w-16 h-16 rounded-full object-cover"
                            />
                        </div>
                        <p className="mt-2 font-semibold">
                            {leaderboardData.champions[0].name}
                        </p>
                        <p className="text-sm text-gray-500">
                            Class {leaderboardData.champions[0].class}
                        </p>
                        <p className="font-bold">
                            {leaderboardData.champions[0].points} pts
                        </p>
                    </div>

                    {/* Gold */}
                    <div className="flex flex-col items-center">
                        <div className="w-24 h-24 rounded-full border-4 border-yellow-400 shadow-lg flex items-center justify-center bg-gray-100">
                            <img
                                src={leaderboardData.champions[1].img}
                                alt=""
                                className="w-20 h-20 rounded-full object-cover"
                            />
                        </div>
                        <p className="mt-2 font-semibold">
                            {leaderboardData.champions[1].name}
                        </p>
                        <p className="text-sm text-gray-500">
                            Class {leaderboardData.champions[1].class}
                        </p>
                        <p className="font-bold">
                            {leaderboardData.champions[1].points} pts
                        </p>
                    </div>

                    {/* Bronze */}
                    <div
                        className="flex flex-col items-center"
                        style={{ transform: "translateY(40px)" }}
                    >
                        <div className="w-20 h-20 rounded-full border-4 border-orange-400 shadow-md flex items-center justify-center bg-gray-100">
                            <img
                                src={leaderboardData.champions[2].img}
                                alt=""
                                className="w-16 h-16 rounded-full object-cover"
                            />
                        </div>
                        <p className="mt-2 font-semibold">
                            {leaderboardData.champions[2].name}
                        </p>
                        <p className="text-sm text-gray-500">
                            Class {leaderboardData.champions[2].class}
                        </p>
                        <p className="font-bold">
                            {leaderboardData.champions[2].points} pts
                        </p>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="flex gap-2 mb-4">
                <div className="flex items-center border rounded-lg px-2 flex-1">
                    <Search className="text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search students..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="flex-1 p-2 outline-none"
                    />
                </div>
                <button className="border rounded-lg px-3 py-1 text-sm hover:bg-gray-50">
                    All Classes
                </button>
                <button className="border rounded-lg px-3 py-1 text-sm hover:bg-gray-50">
                    This Month
                </button>
                <button className="border rounded-lg px-3 py-1 text-sm flex items-center gap-1 hover:bg-gray-50">
                    <Filter size={16} /> More Filters
                </button>
            </div>

            {/* Rankings */}
            <div className="bg-white rounded-xl shadow p-4">
                {filteredRankings.map((student) => (
                    <div
                        key={student.rank}
                        className="flex justify-between items-center py-3 border-b last:border-b-0 hover:bg-gray-50 transition"
                    >
                        <div className="flex items-center gap-3">
                            <span className="font-bold text-gray-700 w-6 text-center">
                                {student.rank}
                            </span>
                            <div className="w-10 h-10 rounded-full bg-gray-200"></div>
                            <div>
                                <p className="font-semibold">{student.name}</p>
                                <p className="text-gray-500 text-sm">Class {student.class}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-6">
                            <div className="text-right">
                                <p className="font-bold">{student.points}</p>
                                <p className="text-xs text-gray-500">{student.accuracy}%</p>
                            </div>
                            <button className="border rounded-lg px-3 py-1 text-sm hover:bg-gray-100">
                                View
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
                {leaderboardData.stats.map((stat, idx) => (
                    <div
                        key={idx}
                        className="bg-white shadow rounded-xl p-4 text-center hover:bg-gray-50 transition"
                    >
                        <p className="text-sm text-gray-500">{stat.label}</p>
                        <p className="font-bold">{stat.value}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
