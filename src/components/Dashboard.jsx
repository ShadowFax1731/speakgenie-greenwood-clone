import React from "react";
import {
    Users,
    BookOpen,
    TrendingUp,
    Trophy,
    Star,
    Flame,
    Zap,
    Eye,
} from "lucide-react";

const Dashboard = () => {
    // Sample data for the charts
    const classEnrollment = [
        { class: "Class 1", students: 35 },
        { class: "Class 2", students: 32 },
        { class: "Class 3", students: 28 },
        { class: "Class 4", students: 30 },
        { class: "Class 5", students: 26 },
        { class: "Class 6", students: 28 },
        { class: "Class 7", students: 33 },
        { class: "Class 8", students: 33 },
    ];

    const maxStudents = Math.max(...classEnrollment.map((c) => c.students));

    const performanceData = {
        excellent: 45, // Green - largest segment
        good: 35, // Blue - second largest
        average: 15, // Orange - smaller
        needs: 5, // Red - smallest
    };

    // Leaderboard data
    const leaderboardData = [
        {
            rank: 1,
            name: "Ahan Kumar",
            class: "Class 8",
            points: 830,
            accuracy: 96,
            totalLessons: 68,
            streak: 15,
            avatar: "AK",
            bgColor: "bg-yellow-400",
            pointsBg: "bg-yellow-600",
        },
        {
            rank: 2,
            name: "Hvff",
            class: "Class 7",
            points: 295,
            accuracy: 94,
            totalLessons: 45,
            streak: 12,
            avatar: "HV",
            bgColor: "bg-blue-400",
            pointsBg: "bg-gray-600",
        },
        {
            rank: 3,
            name: "Flower Girl",
            class: "Class 6",
            points: 190,
            accuracy: 93,
            totalLessons: 38,
            streak: 8,
            avatar: "FG",
            bgColor: "bg-yellow-400",
            pointsBg: "bg-orange-600",
        },
        {
            rank: 4,
            name: "12 June Child Test",
            class: "Class 5",
            points: 165,
            accuracy: 92,
            totalLessons: 32,
            streak: 6,
            avatar: "JC",
            bgColor: "bg-blue-300",
            pointsBg: "bg-blue-600",
        },
        {
            rank: 5,
            name: "Hcdff",
            class: "Class 4",
            points: 160,
            accuracy: 91,
            totalLessons: 30,
            streak: 5,
            avatar: "HC",
            bgColor: "bg-gray-400",
            pointsBg: "bg-blue-600",
        },
        {
            rank: 6,
            name: "Eva",
            class: "Class 3",
            points: 145,
            accuracy: 90,
            totalLessons: 28,
            streak: 4,
            avatar: "EV",
            bgColor: "bg-blue-400",
            pointsBg: "bg-blue-600",
        },
        {
            rank: 7,
            name: "Sophia Kim",
            class: "Class 2",
            points: 138,
            accuracy: 89,
            totalLessons: 26,
            streak: 7,
            avatar: "SK",
            bgColor: "bg-blue-400",
            pointsBg: "bg-blue-600",
        },
        {
            rank: 8,
            name: "James Wilson",
            class: "Class 1",
            points: 132,
            accuracy: 88,
            totalLessons: 24,
            streak: 3,
            avatar: "JW",
            bgColor: "bg-blue-400",
            pointsBg: "bg-blue-600",
        },
        {
            rank: 9,
            name: "Olivia Davis",
            class: "Class 3",
            points: 128,
            accuracy: 87,
            totalLessons: 22,
            streak: 9,
            avatar: "OD",
            bgColor: "bg-blue-400",
            pointsBg: "bg-blue-600",
        },
        {
            rank: 10,
            name: "Liam Garcia",
            class: "Class 1",
            points: 120,
            accuracy: 86,
            totalLessons: 20,
            streak: 2,
            avatar: "LG",
            bgColor: "bg-blue-400",
            pointsBg: "bg-blue-600",
        },
    ];

    // Calculate percentages and create segments for pie chart
    const total =
        performanceData.excellent +
        performanceData.good +
        performanceData.average +
        performanceData.needs;
    const segments = [
        {
            label: "Excellent (90-100%)",
            value: performanceData.excellent,
            color: "text-green-500",
            bgColor: "bg-green-500",
            percentage: ((performanceData.excellent / total) * 100).toFixed(1),
        },
        {
            label: "Good (80-89%)",
            value: performanceData.good,
            color: "text-blue-500",
            bgColor: "bg-blue-500",
            percentage: ((performanceData.good / total) * 100).toFixed(1),
        },
        {
            label: "Average (70-79%)",
            value: performanceData.average,
            color: "text-orange-500",
            bgColor: "bg-orange-500",
            percentage: ((performanceData.average / total) * 100).toFixed(1),
        },
        {
            label: "Needs Improvement",
            value: performanceData.needs,
            color: "text-red-500",
            bgColor: "bg-red-500",
            percentage: ((performanceData.needs / total) * 100).toFixed(1),
        },
    ];

    // Create pie chart using CSS conic-gradient
    const createPieChart = () => {
        let cumulativePercentage = 0;
        const gradientStops = segments.map((segment) => {
            const startPercentage = cumulativePercentage;
            cumulativePercentage += parseFloat(segment.percentage);
            const color =
                segment.bgColor === "bg-green-500"
                    ? "#10b981"
                    : segment.bgColor === "bg-blue-500"
                        ? "#3b82f6"
                        : segment.bgColor === "bg-orange-500"
                            ? "#f97316"
                            : "#ef4444";
            return `${color} ${startPercentage}% ${cumulativePercentage}%`;
        });

        return `conic-gradient(${gradientStops.join(", ")})`;
    };

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-blue-600 mb-2">
                        Greenwood Elementary School
                    </h1>
                    <div className="flex justify-between items-center">
                        <p className="text-gray-600">
                            Welcome back, School Admin! Here's your school's overview.
                        </p>
                        <p className="text-sm text-gray-500">
                            CBSE Board • Last updated: 12/08/2025, 15:46:57
                        </p>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {/* Total Students */}
                    <div className="bg-white rounded-lg p-6 shadow-sm border">
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <p className="text-sm font-medium text-gray-600 mb-1">
                                    TOTAL STUDENTS
                                </p>
                                <p className="text-3xl font-bold text-gray-900">245</p>
                                <p className="text-sm text-green-600">+12% from last month</p>
                            </div>
                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                <Users className="w-6 h-6 text-blue-600" />
                            </div>
                        </div>
                    </div>

                    {/* Total Classes */}
                    <div className="bg-white rounded-lg p-6 shadow-sm border">
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <p className="text-sm font-medium text-gray-600 mb-1">
                                    TOTAL CLASSES
                                </p>
                                <p className="text-3xl font-bold text-gray-900">8</p>
                                <p className="text-sm text-green-600">+8% from last month</p>
                            </div>
                            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                                <BookOpen className="w-6 h-6 text-green-600" />
                            </div>
                        </div>
                    </div>

                    {/* Average Performance */}
                    <div className="bg-white rounded-lg p-6 shadow-sm border">
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <p className="text-sm font-medium text-gray-600 mb-1">
                                    AVG. PERFORMANCE
                                </p>
                                <p className="text-3xl font-bold text-gray-900">86.2%</p>
                                <p className="text-sm text-green-600">+5% from last month</p>
                            </div>
                            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                                <TrendingUp className="w-6 h-6 text-purple-600" />
                            </div>
                        </div>
                    </div>

                    {/* Top Performer */}
                    <div className="bg-white rounded-lg p-6 shadow-sm border">
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <p className="text-sm font-medium text-gray-600 mb-1">
                                    TOP PERFORMER
                                </p>
                                <p className="text-3xl font-bold text-gray-900">830 pts</p>
                                <p className="text-sm text-green-600">Ahan K. Class 8</p>
                            </div>
                            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                                <Trophy className="w-6 h-6 text-orange-600" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Charts Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Class-wise Student Enrollment */}
                    <div className="bg-white rounded-lg p-6 shadow-sm border">
                        <h3 className="text-xl font-semibold text-blue-600 mb-2">
                            Class-wise Student Enrollment
                        </h3>
                        <p className="text-gray-600 mb-6">
                            Student distribution across different grades
                        </p>

                        <div className="space-y-4">
                            {classEnrollment.map((item, index) => (
                                <div key={index} className="flex items-center">
                                    <div className="w-16 text-sm text-gray-600 text-right mr-4">
                                        {item.students}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center mb-1">
                                            <div className="text-xs text-gray-500 w-16">
                                                {item.class}
                                            </div>
                                            <div className="flex-1 mx-2">
                                                <div className="w-full bg-gray-200 rounded-full h-6">
                                                    <div
                                                        className="bg-blue-500 h-6 rounded-full transition-all duration-300"
                                                        style={{
                                                            width: `${(item.students / maxStudents) * 100}%`,
                                                        }}
                                                    ></div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Performance Distribution */}
                    <div className="bg-white rounded-lg p-6 shadow-sm border">
                        <h3 className="text-xl font-semibold text-blue-600 mb-2">
                            Performance Distribution
                        </h3>
                        <p className="text-gray-600 mb-6">
                            Overall accuracy breakdown across all students
                        </p>

                        <div className="flex items-center justify-center mb-6">
                            <div
                                className="w-48 h-48 rounded-full"
                                style={{ background: createPieChart() }}
                            ></div>
                        </div>

                        {/* Legend */}
                        <div className="space-y-3">
                            {segments.map((segment, index) => (
                                <div key={index} className="flex items-center">
                                    <div
                                        className={`w-3 h-3 rounded-full ${segment.bgColor} mr-3`}
                                    ></div>
                                    <span className="text-sm text-gray-700 flex-1">
                                        {segment.label}
                                    </span>
                                    <span className="text-sm font-medium text-gray-900">
                                        {segment.percentage}%
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* School Leaderboard Section */}
                <div className="mt-8 bg-white rounded-lg p-6 shadow-sm border">
                    <div className="flex items-center mb-6">
                        <Trophy className="w-6 h-6 text-yellow-500 mr-2" />
                        <h3 className="text-xl font-semibold text-blue-600">
                            School Leaderboard - Top 10 Champions
                        </h3>
                    </div>
                    <p className="text-gray-600 mb-8">
                        Our highest performing students this month with points and
                        achievements
                    </p>

                    {/* Leaderboard Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
                        {leaderboardData.map((student, index) => (
                            <div key={index} className="relative">
                                {/* Rank Badge */}
                                <div
                                    className={`absolute -top-2 -left-2 z-10 w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold ${student.rank === 1
                                            ? "bg-yellow-500"
                                            : student.rank === 2
                                                ? "bg-gray-500"
                                                : student.rank === 3
                                                    ? "bg-orange-500"
                                                    : "bg-blue-500"
                                        }`}
                                >
                                    #{student.rank}
                                </div>

                                {/* Star Badge for top performers */}
                                {student.rank <= 5 && (
                                    <div className="absolute -top-2 -right-2 z-10">
                                        <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
                                    </div>
                                )}

                                {/* Student Card */}
                                <div className="bg-gray-50 rounded-lg p-4 text-center border-2 border-gray-200 hover:border-blue-300 transition-all duration-200">
                                    {/* Avatar */}
                                    <div
                                        className={`w-20 h-20 ${student.bgColor} rounded-full mx-auto mb-3 flex items-center justify-center text-white font-bold text-lg`}
                                    >
                                        {student.avatar}
                                    </div>

                                    {/* Student Info */}
                                    <h4 className="font-semibold text-gray-900 mb-1 text-sm">
                                        {student.name}
                                    </h4>
                                    <p className="text-xs text-gray-600 mb-3">{student.class}</p>

                                    {/* Points */}
                                    <div
                                        className={`inline-block px-3 py-1 ${student.pointsBg} text-white rounded-full text-sm font-semibold mb-3`}
                                    >
                                        {student.points} pts
                                    </div>

                                    {/* Accuracy */}
                                    <div className="text-green-600 text-sm font-medium mb-2">
                                        {student.accuracy}% Accuracy
                                    </div>

                                    {/* Stats */}
                                    <div className="flex justify-center items-center text-xs text-gray-500 mb-3 space-x-4">
                                        <div className="flex items-center">
                                            <span className="w-2 h-2 bg-yellow-400 rounded-full mr-1"></span>
                                            {student.totalLessons}
                                        </div>
                                        <div className="flex items-center">
                                            <Flame className="w-3 h-3 text-orange-500 mr-1" />
                                            {student.streak} day streak
                                        </div>
                                    </div>

                                    {/* View Profile Button */}
                                    <button className="flex items-center justify-center w-full px-3 py-2 bg-white border border-gray-300 rounded-md text-xs text-gray-700 hover:bg-gray-50 transition-colors duration-200">
                                        <Eye className="w-3 h-3 mr-1" />
                                        View Profile
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Achievement Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Top Scorer */}
                        <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-lg p-6 border border-yellow-200">
                            <div className="flex items-center justify-center w-12 h-12 bg-yellow-500 rounded-lg mb-4 mx-auto">
                                <Trophy className="w-6 h-6 text-white" />
                            </div>
                            <h4 className="font-semibold text-yellow-800 text-center mb-2">
                                Top Scorer
                            </h4>
                            <p className="text-sm text-yellow-700 text-center">
                                Ahan Kumar - 830 pts
                            </p>
                        </div>

                        {/* Longest Streak */}
                        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 border border-green-200">
                            <div className="flex items-center justify-center w-12 h-12 bg-green-500 rounded-lg mb-4 mx-auto">
                                <Flame className="w-6 h-6 text-white" />
                            </div>
                            <h4 className="font-semibold text-green-800 text-center mb-2">
                                Longest Streak
                            </h4>
                            <p className="text-sm text-green-700 text-center">
                                Ahan Kumar - 15 days
                            </p>
                        </div>

                        {/* Most Lessons */}
                        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 border border-blue-200">
                            <div className="flex items-center justify-center w-12 h-12 bg-blue-500 rounded-lg mb-4 mx-auto">
                                <Zap className="w-6 h-6 text-white" />
                            </div>
                            <h4 className="font-semibold text-blue-800 text-center mb-2">
                                Most Lessons
                            </h4>
                            <p className="text-sm text-blue-700 text-center">
                                Ahan Kumar - 68 lessons
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
