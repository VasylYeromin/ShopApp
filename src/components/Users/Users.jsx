
import { useState } from "react";
import {
    FaSearch,
    FaUsers,
    FaUserShield,
    FaUserCog,
    FaUser,
    FaEnvelope,
    FaFilter,
    FaTimes,
} from "react-icons/fa";

const usersData = [
    {
        id: 1,
        name: "John Doe",
        email: "john@example.com",
        role: "Admin",
    },
    {
        id: 2,
        name: "Michael Brown",
        email: "michael@example.com",
        role: "Moderator",
    },
    {
        id: 3,
        name: "Anna Smith",
        email: "anna@example.com",
        role: "User",
    },
];

const getRoleIcon = (role) => {
    switch (role) {
        case "Admin":
            return <FaUserShield />;
        case "Moderator":
            return <FaUserCog />;
        default:
            return <FaUser />;
    }
};

const getRoleStyle = (role) => {
    switch (role) {
        case "Admin":
            return "bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300";
        case "Moderator":
            return "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300";
        default:
            return "bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300";
    }
};

const Users = () => {
    const [search, setSearch] = useState("");
    const [selectedRole, setSelectedRole] = useState("All");

    const filteredUsers = usersData.filter((user) => {
        const matchesSearch = user.name.toLowerCase().includes(search.toLowerCase()) || user.email.toLowerCase().includes(search.toLowerCase());

        const matchesRole = selectedRole === "All" || user.role === selectedRole;

        return matchesSearch && matchesRole;
    });

    const adminCount = usersData.filter((user) => user.role === "Admin").length;

    const moderatorCount = usersData.filter((user) => user.role === "Moderator").length;

    const regularCount = usersData.filter((user) => user.role === "User").length;

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950 px-4 py-10 sm:px-8 transition-colors duration-300">
            <div className="max-w-7xl mx-auto">

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-10">
                    <div>
                        <div className="flex items-center gap-2 text-orange-500 font-semibold text-sm mb-2">
                            <FaUsers />
                            SHOPZONE COMMUNITY
                        </div>

                        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
                            All Users
                        </h1>

                        <p className="text-gray-500 dark:text-gray-400 mt-2">
                            Manage and explore all registered members of your store.
                        </p>
                    </div>

                    <div className="flex items-center gap-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-3 shadow-sm">
                        <FaUsers className="text-orange-500 text-xl" />
                        <div>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                Total Members
                            </p>
                            <p className="text-xl font-bold text-gray-900 dark:text-white">
                                {usersData.length}
                            </p>
                        </div>
                    </div>
                </div>


                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">

                    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 shadow-sm">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    Total Users
                                </p>
                                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                                    {usersData.length}
                                </h2>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-orange-100 dark:bg-orange-900 text-orange-500 flex items-center justify-center text-xl">
                                <FaUsers />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 shadow-sm">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    Administrators
                                </p>
                                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                                    {adminCount}
                                </h2>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-900 text-purple-600 flex items-center justify-center text-xl">
                                <FaUserShield />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 shadow-sm">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    Moderators
                                </p>
                                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                                    {moderatorCount}
                                </h2>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900 text-blue-600 flex items-center justify-center text-xl">
                                <FaUserCog />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 shadow-sm">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    Regular Users
                                </p>
                                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                                    {regularCount}
                                </h2>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-900 text-green-600 flex items-center justify-center text-xl">
                                <FaUser />
                            </div>
                        </div>
                    </div>
                </div>


                <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 mb-8 shadow-sm">
                    <div className="flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between">

                        <div className="relative flex-1">
                            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                            <input
                                type="text"
                                placeholder="Search by name or email..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full pl-11 pr-11 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder-gray-400 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 dark:focus:ring-orange-900 transition"
                            />

                            {search && (
                                <button
                                    type="button"
                                    onClick={() => setSearch("")}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-orange-500"
                                    aria-label="Clear search"
                                >
                                    <FaTimes />
                                </button>
                            )}
                        </div>

                        <div className="flex items-center gap-3">
                            <FaFilter className="text-orange-500" />

                            <select
                                value={selectedRole}
                                onChange={(e) => setSelectedRole(e.target.value)}
                                className="w-full sm:w-48 px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 outline-none focus:border-orange-500 cursor-pointer"
                            >
                                <option value="All">All Roles</option>
                                <option value="Admin">Administrators</option>
                                <option value="Moderator">Moderators</option>
                                <option value="User">Regular Users</option>
                            </select>
                        </div>
                    </div>
                </div>


                <div className="flex items-center justify-between mb-5">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                        Registered Members
                    </h2>

                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        Showing {filteredUsers.length} of {usersData.length}
                    </p>
                </div>


                {filteredUsers.length > 0 ? (
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {filteredUsers.map((user) => (
                            <div
                                key={user.id}
                                className="group bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:border-orange-300 dark:hover:border-orange-700 transition-all duration-300"
                            >
                                <div className="flex items-start justify-between mb-6">
                                    <div className="w-14 h-14 rounded-2xl bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-300 flex items-center justify-center text-xl font-bold group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                                        {user.name.charAt(0).toUpperCase()}
                                    </div>

                                    <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold ${getRoleStyle(user.role)}`}>
                                        {getRoleIcon(user.role)}
                                        {user.role}
                                    </span>
                                </div>

                                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                                    {user.name}
                                </h3>

                                <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                                    <FaEnvelope className="text-orange-500" />
                                    <span className="truncate">{user.email}</span>
                                </div>

                                <div className="border-t border-gray-100 dark:border-gray-800 mt-6 pt-4 flex items-center justify-between">
                                    <span className="text-xs text-gray-400">
                                        Member ID: #{user.id}
                                    </span>

                                    <span className="text-xs font-medium text-green-600 dark:text-green-400">
                                        Registered
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl py-16 px-6 text-center">
                        <div className="w-16 h-16 mx-auto rounded-full bg-orange-100 dark:bg-orange-900 text-orange-500 flex items-center justify-center text-2xl mb-5">
                            <FaSearch />
                        </div>

                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                            No users found
                        </h3>

                        <p className="text-gray-500 dark:text-gray-400 mb-5">
                            Try changing your search or selected role.
                        </p>

                        <button
                            type="button"
                            onClick={() => {
                                setSearch("");
                                setSelectedRole("All");
                            }}
                            className="px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold transition"
                        >
                            Clear Filters
                        </button>
                    </div>
                )}

                <div className="mt-8 text-center text-sm text-gray-400">
                    SHOPZONE User Directory · Community Management
                </div>
            </div>
        </div>
    );
};

export default Users;