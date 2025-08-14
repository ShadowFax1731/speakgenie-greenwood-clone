import React from "react";

export default function Settings() {
    return (
        <div className="p-6 min-h-screen">
            <h1 className="text-2xl font-semibold mb-6">Settings</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Profile Settings */}
                <div className="bg-white rounded-2xl shadow p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-1">
                        Profile Settings
                    </h2>
                    <p className="text-sm text-gray-500 mb-6">
                        Update your personal information and contact details
                    </p>
                    <form className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Full Name
                            </label>
                            <input
                                type="text"
                                defaultValue="Admin User"
                                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Email
                            </label>
                            <input
                                type="email"
                                defaultValue="admin@example.com"
                                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Phone
                            </label>
                            <input
                                type="tel"
                                defaultValue="+1-555-0123"
                                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                            />
                        </div>
                        <button
                            type="submit"
                            onClick={(e) => e.preventDefault()}
                            className="bg-blue-500 text-white px-5 py-2 rounded-lg hover:bg-blue-600 transition-colors"
                        >
                            Update Profile
                        </button>
                    </form>
                </div>

                {/* System Settings */}
                <div className="bg-white rounded-2xl shadow p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-1">
                        System Settings
                    </h2>
                    <p className="text-sm text-gray-500 mb-6">
                        Configure system preferences and default options
                    </p>
                    <form className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Default Language
                            </label>
                            <select className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none">
                                <option>English</option>
                                <option>Spanish</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Time Zone
                            </label>
                            <select className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none">
                                <option>UTC-5 (Eastern Time)</option>
                                <option>UTC+1 (Central European Time)</option>
                            </select>
                        </div>
                        <button
                            type="submit"
                            onClick={(e) => e.preventDefault()}
                            className="bg-blue-500 text-white px-5 py-2 rounded-lg hover:bg-blue-600 transition-colors"
                        >
                            Save Settings
                        </button>
                    </form>
                </div>

                {/* Notification Preferences */}
                <div className="bg-white rounded-2xl shadow p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-1">
                        Notification Preferences
                    </h2>
                    <p className="text-sm text-gray-500 mb-6">
                        Manage how and when you receive notifications
                    </p>
                    <div className="space-y-4">
                        <label className="flex items-start space-x-3">
                            <input type="checkbox" defaultChecked className="mt-1" />
                            <div>
                                <span className="font-medium">Email Notifications</span>
                                <p className="text-sm text-gray-500">
                                    Receive updates via email
                                </p>
                            </div>
                        </label>
                        <label className="flex items-start space-x-3">
                            <input type="checkbox" defaultChecked className="mt-1" />
                            <div>
                                <span className="font-medium">Performance Reports</span>
                                <p className="text-sm text-gray-500">
                                    Weekly performance summaries
                                </p>
                            </div>
                        </label>
                        <label className="flex items-start space-x-3">
                            <input type="checkbox" className="mt-1" />
                            <div>
                                <span className="font-medium">New School Alerts</span>
                                <p className="text-sm text-gray-500">
                                    Notifications for new school registrations
                                </p>
                            </div>
                        </label>
                    </div>
                </div>

                {/* Data Management */}
                <div className="bg-white rounded-2xl shadow p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-1">
                        Data Management
                    </h2>
                    <p className="text-sm text-gray-500 mb-6">
                        Export data and manage system backups
                    </p>
                    <div className="mb-6">
                        <h3 className="text-sm font-medium text-gray-700 mb-3">
                            Export Data
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            <button className="px-3 py-1 bg-gray-100 rounded-full text-sm">
                                Export Student Data
                            </button>
                            <button className="px-3 py-1 bg-gray-100 rounded-full text-sm">
                                Export School Reports
                            </button>
                            <button className="px-3 py-1 bg-gray-100 rounded-full text-sm">
                                Export Analytics
                            </button>
                        </div>
                    </div>
                    <div>
                        <h3 className="text-sm font-medium text-gray-700 mb-3">Backup</h3>
                        <button
                            className="bg-blue-500 text-white px-4 py-1 rounded-lg hover:bg-blue-600 text-sm"
                            onClick={(e) => e.preventDefault()}
                        >
                            Create Backup
                        </button>
                        <p className="text-xs text-gray-500 mt-2">
                            Last backup: March 15, 2024
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
