import * as React from "react";
import { PieChart } from "@mui/x-charts/PieChart";
import { BarChart } from "@mui/x-charts/BarChart";

export default function Analytics() {
    return (
        <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
            {/* Header Stats */}
            <h2 className="text-xl font-bold text-gray-900">Analytics & Reports</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                    {
                        label: "Total Learning Hours",
                        value: "2,847",
                        change: "+12%",
                        color: "text-green-600",
                    },
                    {
                        label: "Lessons Completed",
                        value: "1,892",
                        change: "+18%",
                        color: "text-green-600",
                    },
                    {
                        label: "Average Session Time",
                        value: "24 min",
                        change: "-8%",
                        color: "text-red-600",
                    },
                    {
                        label: "Active Students",
                        value: "1,156",
                        change: "+5%",
                        color: "text-green-600",
                    },
                ].map((stat, idx) => (
                    <div key={idx} className="bg-white rounded-xl shadow p-4">
                        <p className="text-sm text-gray-500">{stat.label}</p>
                        <h3 className="text-2xl font-semibold text-gray-900">
                            {stat.value}
                        </h3>
                        <p className={`text-xs font-medium ${stat.color}`}>
                            {stat.change} from last month
                        </p>
                    </div>
                ))}
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Pie Chart */}
                <div className="bg-white rounded-xl shadow p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">
                        Student Performance Distribution
                    </h4>
                    <p className="text-xs text-gray-500 mb-4">
                        Overall accuracy breakdown across all students
                    </p>
                    <PieChart
                        series={[
                            {
                                data: [
                                    { id: 0, value: 45, label: "Excellent", color: "#10B981" },
                                    { id: 1, value: 35, label: "Good", color: "#FACC15" },
                                    {
                                        id: 2,
                                        value: 20,
                                        label: "Needs Improvement",
                                        color: "#EF4444",
                                    },
                                ],
                            },
                        ]}
                        width={300}
                        height={200}
                    />
                </div>

                {/* Skill Performance */}
                <div className="bg-white rounded-xl shadow p-4 col-span-2 space-y-4">
                    <h4 className="font-semibold text-gray-900">
                        Average Performance by Skill Area
                    </h4>
                    {[
                        { skill: "Vocabulary", value: 82, color: "bg-green-500" },
                        { skill: "Grammar", value: 78, color: "bg-blue-500" },
                        { skill: "Pronunciation", value: 76, color: "bg-yellow-500" },
                        { skill: "Listening", value: 75, color: "bg-purple-500" },
                        { skill: "Speaking", value: 74, color: "bg-red-500" },
                    ].map((item, idx) => (
                        <div key={idx}>
                            <div className="flex justify-between text-sm">
                                <span>{item.skill}</span>
                                <span>{item.value}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <div
                                    className={`${item.color} h-2 rounded-full`}
                                    style={{ width: `${item.value}%` }}
                                />
                            </div>
                        </div>
                    ))}

                    {/* Small bar chart */}
                    <BarChart
                        xAxis={[
                            {
                                scaleType: "band",
                                data: ["Vocab", "Grammar", "Pronun.", "Listening", "Speaking"],
                            },
                        ]}
                        series={[{ data: [82, 78, 76, 75, 74] }]}
                        width={500}
                        height={200}
                    />

                    {/* MoM Improvement */}
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {[
                            { skill: "Vocabulary", change: "+5%" },
                            { skill: "Grammar", change: "+8%" },
                            { skill: "Pronunciation", change: "+12%" },
                            { skill: "Listening", change: "+3%" },
                            { skill: "Speaking", change: "+15%" },
                        ].map((stat, idx) => (
                            <div
                                key={idx}
                                className="bg-green-50 text-green-700 px-3 py-1 rounded-lg text-sm"
                            >
                                {stat.skill}: {stat.change}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Engagement Trends */}
            <div className="bg-white rounded-xl shadow p-4">
                <h4 className="font-semibold text-gray-900">
                    Student Engagement Trends
                </h4>
                <p className="text-xs text-gray-500 mb-4">
                    Monthly engagement patterns and learning time
                </p>
                <BarChart
                    xAxis={[
                        { scaleType: "band", data: ["Jan", "Feb", "Mar", "Apr", "May"] },
                    ]}
                    series={[
                        { data: [45, 50, 48, 55, 58], color: "#3B82F6" },
                        { data: [30, 35, 45, 48, 52], color: "#10B981" },
                    ]}
                    width={600}
                    height={250}
                />
            </div>
        </div>
    );
}
