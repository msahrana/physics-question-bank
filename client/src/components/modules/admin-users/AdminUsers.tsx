'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useSuspenseGetAllUsers } from '@/hooks';
import type { IUserDetails } from '@/interface';
import {
    ArrowLeft,
    ArrowUpRight,
    Search,
    Users,
    GraduationCap,
    Mail,
    CalendarDays,
    UserRound,
    ShieldCheck,
    Eye,
    XCircle,
    CheckCircle2,
    Clock,
    Filter,
    BookOpen,
    Building2,
    Phone,
} from 'lucide-react';

type UserMode = 'STUDENT' | 'TEACHER';

interface AdminUsersProps {
    mode: UserMode;
    userId?: string;
}

type UserStatus = 'ACTIVE' | 'INACTIVE' | 'BLOCKED';

const getUsersFromResponse = (value: unknown): IUserDetails[] => {
    if (Array.isArray(value)) {
        return value as IUserDetails[];
    }

    if (value && typeof value === 'object') {
        const record = value as Record<string, unknown>;

        if ('data' in record) {
            return getUsersFromResponse(record.data);
        }
    }

    return [];
};

const getInitials = (name?: string) => {
    if (!name) return 'U';

    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part.charAt(0).toUpperCase())
        .join('');
};

const formatDate = (date?: string | Date | null) => {
    if (!date) return 'Not available';

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return 'Not available';

    return new Intl.DateTimeFormat('en-BD', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    }).format(parsedDate);
};

const statusStyles: Record<UserStatus, string> = {
    ACTIVE: 'bg-emerald-50 text-emerald-700',
    INACTIVE: 'bg-gray-100 text-gray-600',
    BLOCKED: 'bg-red-50 text-red-600',
};

function StatusBadge({ status }: { status?: string }) {
    const normalizedStatus = (status || 'INACTIVE').toUpperCase() as UserStatus;

    const statusConfig: Record<
        string,
        { label: string; icon: typeof CheckCircle2; className: string }
    > = {
        ACTIVE: {
            label: 'Active',
            icon: CheckCircle2,
            className: statusStyles.ACTIVE,
        },
        INACTIVE: {
            label: 'Inactive',
            icon: Clock,
            className: statusStyles.INACTIVE,
        },
        BLOCKED: {
            label: 'Blocked',
            icon: XCircle,
            className: statusStyles.BLOCKED,
        },
    };

    const config = statusConfig[normalizedStatus] ?? statusConfig.INACTIVE;
    const Icon = config.icon;

    return (
        <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${config.className}`}
        >
            <Icon className="h-3.5 w-3.5" />
            {config.label}
        </span>
    );
}

function ProfileAvatar({ name }: { name?: string }) {
    return (
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-700">
            {getInitials(name)}
        </div>
    );
}

function DashboardHeader({ mode, count }: { mode: UserMode; count: number }) {
    const isStudent = mode === 'STUDENT';

    return (
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
                <div className="mb-2 flex items-center gap-2 text-blue-600">
                    {isStudent ? (
                        <Users className="h-5 w-5" />
                    ) : (
                        <GraduationCap className="h-5 w-5" />
                    )}

                    <span className="text-xs font-semibold uppercase tracking-wider">
                        User Management
                    </span>
                </div>

                <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                    {isStudent ? 'All Students' : 'All Teachers'}
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    {isStudent
                        ? 'Manage student accounts and academic information.'
                        : 'Manage teacher accounts and profile information.'}
                </p>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3">
                <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                    {isStudent ? (
                        <Users className="h-5 w-5" />
                    ) : (
                        <GraduationCap className="h-5 w-5" />
                    )}
                </div>

                <div>
                    <p className="text-xl font-bold text-gray-900">
                        {count.toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-500">
                        Total {isStudent ? 'Students' : 'Teachers'}
                    </p>
                </div>
            </div>
        </div>
    );
}

export default function AdminUsers({ mode, userId }: AdminUsersProps) {
    const router = useRouter();
    const { data: response } = useSuspenseGetAllUsers();

    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('ALL');

    const users = useMemo(() => getUsersFromResponse(response), [response]);

    const filteredUsers = useMemo(() => {
        return users.filter((user) => {
            if (user.role !== mode) return false;

            const searchTerm = search.toLowerCase().trim();

            const matchesSearch =
                !searchTerm ||
                user.name?.toLowerCase().includes(searchTerm) ||
                user.email?.toLowerCase().includes(searchTerm) ||
                user.id?.toLowerCase().includes(searchTerm);

            const matchesStatus =
                statusFilter === 'ALL' || user.status === statusFilter;

            return matchesSearch && matchesStatus;
        });
    }, [users, mode, search, statusFilter]);

    const selectedUser = userId
        ? users.find((user) => user.id === userId && user.role === mode)
        : undefined;

    const isStudent = mode === 'STUDENT';
    const basePath = isStudent ? '/admin/students' : '/admin/teachers';

    const studentProfile = selectedUser?.student;

    if (userId) {
        if (!selectedUser) {
            return (
                <div className="flex min-h-[60vh] flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white p-8 text-center">
                    <UserRound className="mb-4 h-12 w-12 text-gray-300" />

                    <h2 className="text-xl font-bold text-gray-900">
                        {isStudent ? 'Student' : 'Teacher'} Not Found
                    </h2>

                    <p className="mt-2 text-sm text-gray-500">
                        The requested user does not exist or is unavailable.
                    </p>

                    <button
                        type="button"
                        onClick={() => router.push(basePath)}
                        className="mt-5 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                    >
                        Back to {isStudent ? 'Students' : 'Teachers'}
                    </button>
                </div>
            );
        }

        return (
            <div className="min-h-screen space-y-6 bg-gray-50/70 p-4 sm:p-6 lg:p-8">
                <button
                    type="button"
                    onClick={() => router.push(basePath)}
                    className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-blue-600"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to {isStudent ? 'Students' : 'Teachers'}
                </button>

                {/* Profile Header */}
                <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-50 text-2xl font-bold text-blue-700">
                            {getInitials(selectedUser.name)}
                        </div>

                        <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-3">
                                <h1 className="text-2xl font-bold text-gray-900">
                                    {selectedUser.name}
                                </h1>

                                <StatusBadge status={selectedUser.status} />
                            </div>

                            <p className="mt-2 flex items-center gap-2 text-sm text-gray-500">
                                <Mail className="h-4 w-4" />
                                {selectedUser.email}
                            </p>

                            <p className="mt-2 text-xs font-medium text-gray-400">
                                {isStudent ? 'Student' : 'Teacher'} ID:{' '}
                                {selectedUser.id}
                            </p>
                        </div>

                        <div className="rounded-xl bg-blue-50 px-4 py-3 text-center">
                            <ShieldCheck className="mx-auto h-6 w-6 text-blue-600" />
                            <p className="mt-1 text-xs font-semibold text-blue-700">
                                {selectedUser.emailVerified
                                    ? 'Verified Account'
                                    : 'Unverified Account'}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Information Cards */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                        <h2 className="mb-5 text-lg font-bold text-gray-900">
                            Account Information
                        </h2>

                        <div className="space-y-5">
                            <InfoRow
                                icon={<UserRound />}
                                label="Full Name"
                                value={selectedUser.name}
                            />

                            <InfoRow
                                icon={<Mail />}
                                label="Email Address"
                                value={selectedUser.email}
                            />

                            <InfoRow
                                icon={<ShieldCheck />}
                                label="Account Role"
                                value={selectedUser.role}
                            />

                            <InfoRow
                                icon={<CheckCircle2 />}
                                label="Email Verification"
                                value={
                                    selectedUser.emailVerified
                                        ? 'Verified'
                                        : 'Not Verified'
                                }
                            />

                            <InfoRow
                                icon={<CalendarDays />}
                                label="Joined Date"
                                value={formatDate(selectedUser.createdAt)}
                            />
                        </div>
                    </div>

                    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                        <h2 className="mb-5 text-lg font-bold text-gray-900">
                            {isStudent
                                ? 'Academic Information'
                                : 'Teacher Information'}
                        </h2>

                        {isStudent ? (
                            <div className="space-y-5">
                                <InfoRow
                                    icon={<GraduationCap />}
                                    label="Class Level"
                                    value={studentProfile?.classLevel}
                                />

                                <InfoRow
                                    icon={<Building2 />}
                                    label="Institution"
                                    value={studentProfile?.institution}
                                />

                                <InfoRow
                                    icon={<BookOpen />}
                                    label="Education Board"
                                    value={studentProfile?.board}
                                />

                                <InfoRow
                                    icon={<CalendarDays />}
                                    label="Academic Year"
                                    value={studentProfile?.academicYear}
                                />

                                <InfoRow
                                    icon={<Phone />}
                                    label="Contact Number"
                                    value={studentProfile?.contactNumber}
                                />
                            </div>
                        ) : (
                            <div className="space-y-5">
                                <InfoRow
                                    icon={<ShieldCheck />}
                                    label="Account Status"
                                    value={selectedUser.status}
                                />

                                <InfoRow
                                    icon={<CalendarDays />}
                                    label="Joined Date"
                                    value={formatDate(selectedUser.createdAt)}
                                />

                                <InfoRow
                                    icon={<Mail />}
                                    label="Email Verification"
                                    value={
                                        selectedUser.emailVerified
                                            ? 'Verified'
                                            : 'Not Verified'
                                    }
                                />

                                <p className="rounded-xl bg-blue-50 p-4 text-sm leading-6 text-blue-700">
                                    Additional teacher profile information can
                                    be displayed here when your teacher profile
                                    fields are available.
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                    <h2 className="mb-3 text-lg font-bold text-gray-900">
                        Account Timeline
                    </h2>

                    <div className="flex flex-wrap gap-8">
                        <div>
                            <p className="text-xs text-gray-500">Created At</p>
                            <p className="mt-1 text-sm font-semibold text-gray-800">
                                {formatDate(selectedUser.createdAt)}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-gray-500">
                                Last Updated
                            </p>
                            <p className="mt-1 text-sm font-semibold text-gray-800">
                                {formatDate(selectedUser.updatedAt)}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen space-y-6 bg-gray-50/70 p-4 sm:p-6 lg:p-8">
            <DashboardHeader
                mode={mode}
                count={users.filter((user) => user.role === mode).length}
            />

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <SummaryCard
                    title="Total Users"
                    value={users.filter((user) => user.role === mode).length}
                    icon={<Users />}
                    color="blue"
                />

                <SummaryCard
                    title="Active Users"
                    value={
                        users.filter(
                            (user) =>
                                user.role === mode && user.status === 'ACTIVE',
                        ).length
                    }
                    icon={<CheckCircle2 />}
                    color="emerald"
                />

                <SummaryCard
                    title="Unverified Emails"
                    value={
                        users.filter(
                            (user) => user.role === mode && !user.emailVerified,
                        ).length
                    }
                    icon={<Clock />}
                    color="orange"
                />
            </div>

            {/* Users Table */}
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                <div className="border-b border-gray-100 p-5 sm:p-6">
                    <div className="mb-5">
                        <h2 className="text-lg font-bold text-gray-900">
                            {isStudent
                                ? 'Student Directory'
                                : 'Teacher Directory'}
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            Search and manage registered{' '}
                            {isStudent ? 'students' : 'teachers'}.
                        </p>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row">
                        <div className="relative flex-1">
                            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

                            <input
                                value={search}
                                onChange={(event) =>
                                    setSearch(event.target.value)
                                }
                                placeholder={`Search ${isStudent ? 'students' : 'teachers'} by name, email or ID...`}
                                className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                            />
                        </div>

                        <div className="relative sm:w-48">
                            <Filter className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

                            <select
                                value={statusFilter}
                                onChange={(event) =>
                                    setStatusFilter(event.target.value)
                                }
                                className="w-full appearance-none rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm text-gray-600 outline-none focus:border-blue-500"
                            >
                                <option value="ALL">All Status</option>
                                <option value="ACTIVE">Active</option>
                                <option value="INACTIVE">Inactive</option>
                                <option value="BLOCKED">Blocked</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-187.5 text-left">
                        <thead className="bg-gray-50">
                            <tr className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                                <th className="px-6 py-4">User</th>
                                <th className="px-6 py-4">Email</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Joined Date</th>
                                <th className="px-6 py-4">Verification</th>
                                <th className="px-6 py-4 text-right">Action</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-100">
                            {filteredUsers.map((user) => (
                                <tr
                                    key={user.id}
                                    className="transition hover:bg-gray-50"
                                >
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <ProfileAvatar name={user.name} />

                                            <div>
                                                <p className="text-sm font-semibold text-gray-900">
                                                    {user.name}
                                                </p>

                                                <p className="mt-1 text-xs text-gray-400">
                                                    ID: {user.id.slice(0, 8)}
                                                </p>
                                            </div>
                                        </div>
                                    </td>

                                    <td className="px-6 py-4 text-sm text-gray-600">
                                        {user.email}
                                    </td>

                                    <td className="px-6 py-4">
                                        <StatusBadge status={user.status} />
                                    </td>

                                    <td className="px-6 py-4 text-sm text-gray-500">
                                        {formatDate(user.createdAt)}
                                    </td>

                                    <td className="px-6 py-4">
                                        {user.emailVerified ? (
                                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600">
                                                <CheckCircle2 className="h-4 w-4" />
                                                Verified
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-orange-600">
                                                <Clock className="h-4 w-4" />
                                                Pending
                                            </span>
                                        )}
                                    </td>

                                    <td className="px-6 py-4 text-right">
                                        <Link
                                            href={`${basePath}/${user.id}`}
                                            aria-label={`View ${user.name} details`}
                                            className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                                        >
                                            <Eye className="h-4 w-4" />
                                            View
                                            <ArrowUpRight className="h-3.5 w-3.5" />
                                        </Link>
                                    </td>
                                </tr>
                            ))}

                            {filteredUsers.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={6}
                                        className="px-6 py-16 text-center"
                                    >
                                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gray-100 text-gray-400">
                                            <Search className="h-6 w-6" />
                                        </div>

                                        <h3 className="mt-4 font-semibold text-gray-900">
                                            No{' '}
                                            {isStudent
                                                ? 'students'
                                                : 'teachers'}{' '}
                                            found
                                        </h3>

                                        <p className="mt-1 text-sm text-gray-500">
                                            Try changing your search or filter.
                                        </p>

                                        {(search || statusFilter !== 'ALL') && (
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setSearch('');
                                                    setStatusFilter('ALL');
                                                }}
                                                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
                                            >
                                                <XCircle className="h-4 w-4" />
                                                Clear filters
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="flex flex-col justify-between gap-2 border-t border-gray-100 px-6 py-4 sm:flex-row sm:items-center">
                    <p className="text-xs text-gray-500">
                        Showing {filteredUsers.length} of{' '}
                        {users.filter((user) => user.role === mode).length}{' '}
                        {isStudent ? 'students' : 'teachers'}
                    </p>

                    <p className="text-xs text-gray-400">
                        Physics Academy Administration
                    </p>
                </div>
            </div>
        </div>
    );
}

function SummaryCard({
    title,
    value,
    icon,
    color,
}: {
    title: string;
    value: number;
    icon: React.ReactNode;
    color: 'blue' | 'emerald' | 'orange';
}) {
    const styles = {
        blue: 'bg-blue-50 text-blue-600',
        emerald: 'bg-emerald-50 text-emerald-600',
        orange: 'bg-orange-50 text-orange-600',
    };

    return (
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-500">{title}</p>
                <div className={`rounded-xl p-3 ${styles[color]}`}>{icon}</div>
            </div>

            <h3 className="mt-4 text-3xl font-bold text-gray-900">
                {value.toLocaleString()}
            </h3>
        </div>
    );
}

function InfoRow({
    icon,
    label,
    value,
}: {
    icon: React.ReactNode;
    label: string;
    value?: string | number | null;
}) {
    return (
        <div className="flex items-start gap-3">
            <div className="mt-0.5 rounded-lg bg-gray-50 p-2 text-gray-500">
                {icon}
            </div>

            <div className="min-w-0 flex-1">
                <p className="text-xs text-gray-400">{label}</p>
                <p className="mt-1 wrap-break-word text-sm font-semibold text-gray-800">
                    {value || 'Not available'}
                </p>
            </div>
        </div>
    );
}
