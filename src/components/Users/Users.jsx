import { useMemo, useState } from "react";
import {
    FaCalendarAlt,
    FaChevronDown,
    FaEnvelope,
    FaEye,
    FaFilter,
    FaIdBadge,
    FaSearch,
    FaSort,
    FaTimes,
    FaUser,
    FaUserCheck,
    FaUserCog,
    FaUsers,
    FaUserShield,
} from "react-icons/fa";

const INITIAL_USERS = [
    { id: 1, name: "John Doe", email: "john@example.com", role: "Admin", status: "Active", joined: "2026-01-12" },
    { id: 2, name: "Michael Brown", email: "michael@example.com", role: "Moderator", status: "Active", joined: "2026-02-18" },
    { id: 3, name: "Anna Smith", email: "anna@example.com", role: "User", status: "Active", joined: "2026-03-05" },
    { id: 4, name: "David Wilson", email: "david@example.com", role: "User", status: "Inactive", joined: "2026-04-10" },
    { id: 5, name: "Emily Johnson", email: "emily@example.com", role: "Moderator", status: "Active", joined: "2026-05-21" },
    { id: 6, name: "Daniel Taylor", email: "daniel@example.com", role: "User", status: "Blocked", joined: "2026-06-14" },
];

const ROLE_CONFIG = {
    Admin: {
        icon: FaUserShield,
        badge: "bg-purple-50 text-purple-700 dark:bg-purple-500/10 dark:text-purple-300",
        statIcon: "bg-purple-50 text-purple-500 dark:bg-purple-500/10",
    },
    Moderator: {
        icon: FaUserCog,
        badge: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
        statIcon: "bg-blue-50 text-blue-500 dark:bg-blue-500/10",
    },
    User: {
        icon: FaUser,
        badge: "bg-orange-50 text-orange-700 dark:bg-orange-500/10 dark:text-orange-300",
        statIcon: "bg-orange-50 text-orange-500 dark:bg-orange-500/10",
    },
};

const STATUS_CONFIG = {
    Active: "bg-green-50 text-green-700 dark:bg-green-500/10 dark:text-green-400",
    Inactive: "bg-gray-100 text-gray-600 dark:bg-gray-700/50 dark:text-gray-300",
    Blocked: "bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-400",
};

const dateFormatter = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
});

const formatDate = (date) => dateFormatter.format(new Date(date));

const Avatar = ({ name, size = "md" }) => {
    const dimensions = size === "lg" ? "w-20 h-20 text-3xl" : "w-14 h-14 text-xl";
    return (
        <div
            className={`${dimensions} shrink-0 rounded-2xl bg-orange-100 dark:bg-orange-500/10 text-orange-600 dark:text-orange-400 flex items-center justify-center font-bold`}
        >
            {name.charAt(0).toUpperCase()}
        </div>
    );
};

const RoleBadge = ({ role }) => {
    const { icon: Icon, badge } = ROLE_CONFIG[role];
    return (
        <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold ${badge}`}>
            <Icon />
            {role}
        </span>
    );
};

const StatusBadge = ({ status }) => (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${STATUS_CONFIG[status]}`}>
        {status}
    </span>
);

const SelectField = ({ id, label, value, onChange, options, icon: Icon, className = "" }) => (
    <div className="relative">
        <label htmlFor={id} className="sr-only">
            {label}
        </label>
        {Icon && <Icon className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-500 pointer-events-none" />}
        <select
            id={id}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className={`${className} appearance-none ${Icon ? "pl-11" : "px-4"} pr-10 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 outline-none focus:border-orange-500 cursor-pointer`}
        >
            {options.map((opt) => (
                <option key={opt.value} value={opt.value}>
                    {opt.label}
                </option>
            ))}
        </select>
        <FaChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-xs pointer-events-none" />
    </div>
);

const StatCard = ({ label, value, icon: Icon, iconStyle }) => (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
            <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{label}</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{value}</p>
            </div>
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${iconStyle}`}>
                <Icon />
            </div>
        </div>
    </div>
);

const UserCard = ({ user, onInspect }) => (
    <article className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 shadow-sm hover:shadow-lg hover:border-orange-200 dark:hover:border-orange-900 transition-all duration-200">
        <div className="flex items-start justify-between gap-3 mb-5">
            <Avatar name={user.name} />
            <RoleBadge role={user.role} />
        </div>

        <div className="mb-5">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">{user.name}</h3>
            <div className="flex items-center gap-2 mt-2 text-sm text-gray-500 dark:text-gray-400 min-w-0">
                <FaEnvelope className="text-orange-500 shrink-0" />
                <span className="truncate">{user.email}</span>
            </div>
        </div>

        <div className="flex items-center justify-between mb-5">
            <span className="text-sm text-gray-500 dark:text-gray-400">Account Status</span>
            <StatusBadge status={user.status} />
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-gray-100 dark:border-gray-800 pt-4">
            <div className="text-xs text-gray-400">
                <p>Member #{user.id}</p>
                <p className="mt-1">Joined {formatDate(user.joined)}</p>
            </div>
            <button
                type="button"
                onClick={() => onInspect(user)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-orange-50 dark:bg-orange-500/10 text-orange-600 dark:text-orange-400 hover:bg-orange-500 hover:text-white text-sm font-semibold transition-colors"
            >
                <FaEye />
                Details
            </button>
        </div>
    </article>
);

const UserDetailsModal = ({ user, onClose }) => {
    if (!user) return null;

    const rows = [
        { label: "Member ID", icon: FaIdBadge, value: <span className="font-semibold text-gray-900 dark:text-white">#{user.id}</span> },
        { label: "Role", icon: FaUserCog, value: <RoleBadge role={user.role} /> },
        { label: "Status", icon: FaUserCheck, value: <StatusBadge status={user.status} /> },
        {
            label: "Registration Date",
            icon: FaCalendarAlt,
            value: <span className="text-sm font-semibold text-gray-900 dark:text-white">{formatDate(user.joined)}</span>,
        },
    ];

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
            onClick={onClose}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="user-modal-title"
                className="relative w-full max-w-md bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-2xl p-6"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-center justify-between mb-6">
                    <h2 id="user-modal-title" className="text-xl font-bold text-gray-900 dark:text-white">
                        User Details
                    </h2>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close user details"
                        className="w-9 h-9 flex items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white transition"
                    >
                        <FaTimes />
                    </button>
                </div>

                <div className="flex flex-col items-center text-center pb-6 border-b border-gray-100 dark:border-gray-800">
                    <Avatar name={user.name} size="lg" />
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-4">{user.name}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{user.email}</p>
                </div>

                <dl className="space-y-4 py-6">
                    {rows.map(({ label, icon: Icon, value }) => (
                        <div key={label} className="flex items-center justify-between gap-3">
                            <dt className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                                <Icon />
                                {label}
                            </dt>
                            <dd>{value}</dd>
                        </div>
                    ))}
                </dl>

                <button
                    type="button"
                    onClick={onClose}
                    className="w-full py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold transition-colors"
                >
                    Close
                </button>
            </div>
        </div>
    );
};

const ROLE_OPTIONS = [
    { value: "All", label: "All Roles" },
    { value: "Admin", label: "Administrators" },
    { value: "Moderator", label: "Moderators" },
    { value: "User", label: "Regular Users" },
];

const STATUS_OPTIONS = [
    { value: "All", label: "All Statuses" },
    { value: "Active", label: "Active" },
    { value: "Inactive", label: "Inactive" },
    { value: "Blocked", label: "Blocked" },
];

const SORT_OPTIONS = [
    { value: "name", label: "Sort by name" },
    { value: "newest", label: "Newest first" },
    { value: "oldest", label: "Oldest first" },
];

const Users = () => {
    const [users] = useState(INITIAL_USERS);
    const [search, setSearch] = useState("");
    const [selectedRole, setSelectedRole] = useState("All");
    const [selectedStatus, setSelectedStatus] = useState("All");
    const [sortBy, setSortBy] = useState("name");
    const [selectedUser, setSelectedUser] = useState(null);

    const stats = useMemo(() => {
        const counts = users.reduce(
            (acc, user) => {
                acc.roles[user.role] = (acc.roles[user.role] ?? 0) + 1;
                acc.statuses[user.status] = (acc.statuses[user.status] ?? 0) + 1;
                return acc;
            },
            { roles: {}, statuses: {} }
        );

        return [
            {
                label: "Total Members",
                value: users.length,
                icon: FaUsers,
                iconStyle: "bg-orange-50 text-orange-500 dark:bg-orange-500/10",
            },
            {
                label: "Administrators",
                value: counts.roles.Admin ?? 0,
                icon: FaUserShield,
                iconStyle: ROLE_CONFIG.Admin.statIcon,
            },
            {
                label: "Moderators",
                value: counts.roles.Moderator ?? 0,
                icon: FaUserCog,
                iconStyle: ROLE_CONFIG.Moderator.statIcon,
            },
            {
                label: "Active Members",
                value: counts.statuses.Active ?? 0,
                icon: FaUserCheck,
                iconStyle: "bg-green-50 text-green-500 dark:bg-green-500/10",
            },
        ];
    }, [users]);

    const filteredUsers = useMemo(() => {
        const query = search.toLowerCase().trim();

        return users
            .filter((user) => {
                const matchesSearch =
                    !query ||
                    user.name.toLowerCase().includes(query) ||
                    user.email.toLowerCase().includes(query) ||
                    String(user.id).includes(query);

                const matchesRole = selectedRole === "All" || user.role === selectedRole;
                const matchesStatus = selectedStatus === "All" || user.status === selectedStatus;

                return matchesSearch && matchesRole && matchesStatus;
            })
            .sort((a, b) => {
                if (sortBy === "newest") return new Date(b.joined) - new Date(a.joined);
                if (sortBy === "oldest") return new Date(a.joined) - new Date(b.joined);
                return a.name.localeCompare(b.name);
            });
    }, [users, search, selectedRole, selectedStatus, sortBy]);

    const hasFilters = search !== "" || selectedRole !== "All" || selectedStatus !== "All";

    const clearFilters = () => {
        setSearch("");
        setSelectedRole("All");
        setSelectedStatus("All");
        setSortBy("name");
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950 px-4 py-8 sm:px-6 lg:px-8 transition-colors duration-300">
            <div className="max-w-7xl mx-auto">

                <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mb-9">
                    <div>
                        <div className="flex items-center gap-2 text-orange-500 text-sm font-semibold mb-2">
                            <FaUsers />
                            SHOPZONE COMMUNITY
                        </div>
                        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
                            Users Management
                        </h1>
                        <p className="mt-2 text-gray-500 dark:text-gray-400">
                            Manage members, monitor accounts and explore user information.
                        </p>
                    </div>

                    <div className="flex items-center gap-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-3 shadow-sm">
                        <div className="w-11 h-11 rounded-xl bg-orange-50 dark:bg-orange-500/10 flex items-center justify-center text-orange-500 text-xl">
                            <FaUsers />
                        </div>
                        <div>
                            <p className="text-xs text-gray-500 dark:text-gray-400">Registered Members</p>
                            <p className="text-xl font-bold text-gray-900 dark:text-white">{users.length}</p>
                        </div>
                    </div>
                </header>

                <section aria-label="User statistics" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
                    {stats.map((stat) => (
                        <StatCard key={stat.label} {...stat} />
                    ))}
                </section>

                <section aria-label="Filter users" className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 shadow-sm mb-8">
                    <div className="flex flex-col lg:flex-row gap-4">
                        <div className="relative flex-1">
                            <label htmlFor="user-search" className="sr-only">
                                Search users
                            </label>
                            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                                id="user-search"
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search by name, email or ID..."
                                className="w-full pl-11 pr-11 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder-gray-400 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/10 transition"
                            />
                            {search && (
                                <button
                                    type="button"
                                    onClick={() => setSearch("")}
                                    aria-label="Clear search"
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-orange-500"
                                >
                                    <FaTimes />
                                </button>
                            )}
                        </div>

                        <SelectField
                            id="role-filter"
                            label="Filter by role"
                            value={selectedRole}
                            onChange={setSelectedRole}
                            options={ROLE_OPTIONS}
                            icon={FaFilter}
                            className="w-full lg:w-48"
                        />

                        <SelectField
                            id="status-filter"
                            label="Filter by status"
                            value={selectedStatus}
                            onChange={setSelectedStatus}
                            options={STATUS_OPTIONS}
                            className="w-full lg:w-40"
                        />
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            <span className="font-semibold text-gray-900 dark:text-white">
                                {filteredUsers.length}
                            </span>{" "}
                            users found
                        </p>

                        {hasFilters && (
                            <button
                                type="button"
                                onClick={clearFilters}
                                className="flex items-center gap-2 text-sm font-semibold text-orange-500 hover:text-orange-600 transition-colors"
                            >
                                <FaTimes />
                                Clear all filters
                            </button>
                        )}
                    </div>
                </section>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
                    <div>
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Registered Members</h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                            Browse and review registered accounts.
                        </p>
                    </div>

                    <div className="flex items-center gap-2">
                        <FaSort className="text-gray-400" />
                        <label htmlFor="user-sort" className="sr-only">
                            Sort users
                        </label>
                        <select
                            id="user-sort"
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="bg-transparent text-sm text-gray-600 dark:text-gray-300 outline-none cursor-pointer"
                        >
                            {SORT_OPTIONS.map((opt) => (
                                <option key={opt.value} value={opt.value}>
                                    {opt.label}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                {filteredUsers.length > 0 ? (
                    <section aria-label="Registered members" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                        {filteredUsers.map((user) => (
                            <UserCard key={user.id} user={user} onInspect={setSelectedUser} />
                        ))}
                    </section>
                ) : (
                    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl py-16 px-6 text-center">
                        <div className="w-16 h-16 mx-auto rounded-2xl bg-orange-50 dark:bg-orange-500/10 text-orange-500 flex items-center justify-center text-2xl mb-5">
                            <FaSearch />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No users found</h3>
                        <p className="text-gray-500 dark:text-gray-400 mb-6 max-w-md mx-auto">
                            We couldn&apos;t find any users matching your search criteria. Try adjusting your filters.
                        </p>
                        <button
                            type="button"
                            onClick={clearFilters}
                            className="px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold transition-colors"
                        >
                            Clear Filters
                        </button>
                    </div>
                )}

                <UserDetailsModal user={selectedUser} onClose={() => setSelectedUser(null)} />

                <footer className="mt-10 pt-6 border-t border-gray-200 dark:border-gray-800 text-center">
                    <p className="text-sm text-gray-400">SHOPZONE User Management · Community Administration</p>
                </footer>
            </div>
        </div>
    );
};

export default Users;