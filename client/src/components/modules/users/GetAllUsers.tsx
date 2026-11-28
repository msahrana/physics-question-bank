'use client';

import { useMemo, useState } from 'react';
import { useSuspenseGetAllUsers } from '@/hooks';
import type { IUserDetails } from '@/interface';

import {
    Users as UsersIcon,
    Search,
    Mail,
    Phone,
    CalendarDays,
    GraduationCap,
    UserRound,
    ShieldCheck,
    CheckCircle2,
    XCircle,
    ChevronLeft,
    ChevronRight,
    Clock,
    Check,
    Ban,
} from 'lucide-react';

import Image from 'next/image';
import { TeacherVerificationStatus } from '@/types';

const GetAllUsers = () => {
    const { data } = useSuspenseGetAllUsers();

    const [search, setSearch] = useState('');
    const [roleFilter, setRoleFilter] = useState('ALL');
    const [statusFilter, setStatusFilter] = useState('ALL');

    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);

    const users: IUserDetails[] = data.data ?? [];

    // Filters
    const filteredUsers = useMemo(() => {
        return users.filter((user) => {
            const searchValue = search.toLowerCase();

            const matchesSearch =
                user.name.toLowerCase().includes(searchValue) ||
                user.email.toLowerCase().includes(searchValue) ||
                (user.student?.contactNumber ?? '').includes(searchValue);

            const matchesRole =
                roleFilter === 'ALL' || user.role === roleFilter;

            const matchesStatus =
                statusFilter === 'ALL' || user.status === statusFilter;

            return matchesSearch && matchesRole && matchesStatus;
        });
    }, [users, search, roleFilter, statusFilter]);

    // Pagination
    const totalUsers = filteredUsers.length;
    const totalPages = Math.ceil(totalUsers / pageSize);

    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = Math.min(startIndex + pageSize, totalUsers);

    const paginatedUsers = useMemo(
        () => filteredUsers.slice(startIndex, endIndex),
        [filteredUsers, startIndex, endIndex],
    );

    const handleSearch = (value: string) => {
        setSearch(value);
        setCurrentPage(1);
    };

    const handleRoleFilter = (value: string) => {
        setRoleFilter(value);
        setCurrentPage(1);
    };

    const handleStatusFilter = (value: string) => {
        setStatusFilter(value);
        setCurrentPage(1);
    };

    const handlePageSize = (value: number) => {
        setPageSize(value);
        setCurrentPage(1);
    };

    const getPageNumbers = () => {
        const pages: number[] = [];

        const start = Math.max(1, currentPage - 2);
        const end = Math.min(totalPages, currentPage + 2);

        for (let page = start; page <= end; page++) {
            pages.push(page);
        }

        return pages;
    };

    // Teacher verification UI handler
    // Connect this to your mutation hook after confirming the API endpoint.
    const handleTeacherStatus = (
        userId: string,
        status: TeacherVerificationStatus,
    ) => {
        console.log('Teacher verification:', { userId, status });
    };

    const stats = [
        {
            title: 'Total Users',
            value: users.length,
            icon: UsersIcon,
            color: 'bg-blue-100 text-blue-600',
        },
        {
            title: 'Students',
            value: users.filter((user) => user.role === 'STUDENT').length,
            icon: GraduationCap,
            color: 'bg-green-100 text-green-600',
        },
        {
            title: 'Teachers',
            value: users.filter((user) => user.role === 'TEACHER').length,
            icon: UserRound,
            color: 'bg-orange-100 text-orange-600',
        },
        {
            title: 'Administrators',
            value: users.filter((user) =>
                ['ADMIN', 'SUPER_ADMIN'].includes(user.role),
            ).length,
            icon: ShieldCheck,
            color: 'bg-purple-100 text-purple-600',
        },
    ];

    const roleStyles: Record<string, string> = {
        SUPER_ADMIN: 'bg-purple-100 text-purple-700',
        ADMIN: 'bg-blue-100 text-blue-700',
        TEACHER: 'bg-orange-100 text-orange-700',
        STUDENT: 'bg-green-100 text-green-700',
    };

    const statusStyles: Record<string, string> = {
        ACTIVE: 'bg-green-100 text-green-700',
        INACTIVE: 'bg-gray-100 text-gray-700',
        BLOCKED: 'bg-red-100 text-red-700',
    };

    const verificationStyles: Record<string, string> = {
        PENDING: 'bg-yellow-100 text-yellow-700',
        APPROVED: 'bg-green-100 text-green-700',
        REJECTED: 'bg-red-100 text-red-700',
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold tracking-tight">
                    User Management
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">
                    Manage all students, teachers, and administrators.
                </p>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <div
                            key={stat.title}
                            className="rounded-xl border bg-card p-5 shadow-sm"
                        >
                            <div className="flex items-center justify-between">
                                <p className="text-sm font-medium text-muted-foreground">
                                    {stat.title}
                                </p>
                                <div className={`rounded-lg p-2 ${stat.color}`}>
                                    <Icon size={20} />
                                </div>
                            </div>
                            <p className="mt-3 text-2xl font-bold">
                                {stat.value}
                            </p>
                        </div>
                    );
                })}
            </div>

            {/* Search and Filters */}
            <div className="flex flex-col gap-3 md:flex-row">
                <div className="relative flex-1">
                    <Search
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    />
                    <input
                        type="search"
                        placeholder="Search name, email or phone..."
                        value={search}
                        onChange={(event) => handleSearch(event.target.value)}
                        className="h-11 w-full rounded-lg border bg-background pl-10 pr-4 text-sm outline-none focus:border-blue-500"
                    />
                </div>

                <select
                    value={roleFilter}
                    onChange={(event) => handleRoleFilter(event.target.value)}
                    className="h-11 rounded-lg border bg-background px-4 text-sm outline-none"
                >
                    <option value="ALL">All Roles</option>
                    <option value="SUPER_ADMIN">Super Admin</option>
                    <option value="ADMIN">Admin</option>
                    <option value="TEACHER">Teacher</option>
                    <option value="STUDENT">Student</option>
                </select>

                <select
                    value={statusFilter}
                    onChange={(event) => handleStatusFilter(event.target.value)}
                    className="h-11 rounded-lg border bg-background px-4 text-sm outline-none"
                >
                    <option value="ALL">All Status</option>
                    <option value="ACTIVE">Active</option>
                    <option value="INACTIVE">Inactive</option>
                    <option value="BLOCKED">Blocked</option>
                </select>
            </div>

            {/* Users Table */}
            <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
                <div className="flex flex-col justify-between gap-2 border-b p-5 sm:flex-row sm:items-center">
                    <div>
                        <h2 className="font-semibold">All Users</h2>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Showing {totalUsers === 0 ? 0 : startIndex + 1} to{' '}
                            {endIndex} of {totalUsers} users
                        </p>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <UsersIcon size={17} />
                        User Directory
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-300 text-left text-sm">
                        <thead className="bg-muted/50 text-xs uppercase text-muted-foreground">
                            <tr>
                                <th className="px-5 py-4 font-semibold">
                                    User
                                </th>
                                <th className="px-5 py-4 font-semibold">
                                    Role
                                </th>
                                <th className="px-5 py-4 font-semibold">
                                    Teacher Verification
                                </th>
                                <th className="px-5 py-4 font-semibold">
                                    Contact
                                </th>
                                <th className="px-5 py-4 font-semibold">
                                    Email Verified
                                </th>
                                <th className="px-5 py-4 font-semibold">
                                    Status
                                </th>
                                <th className="px-5 py-4 font-semibold">
                                    Joined Date
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-border">
                            {paginatedUsers.map((user) => {
                                const verificationStatus =
                                    user.teacherVerificationStatus;

                                return (
                                    <tr
                                        key={user.id}
                                        className="transition-colors hover:bg-muted/30"
                                    >
                                        {/* User */}
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-blue-100 font-semibold text-blue-700">
                                                    {user.imageUrl ? (
                                                        <Image
                                                            src={user.imageUrl}
                                                            alt={user.name}
                                                            fill
                                                            sizes="40px"
                                                            className="object-cover"
                                                        />
                                                    ) : (
                                                        user.name
                                                            .charAt(0)
                                                            .toUpperCase()
                                                    )}
                                                </div>

                                                <div>
                                                    <p className="font-semibold">
                                                        {user.name}
                                                    </p>
                                                    <p className="flex items-center gap-1 text-xs text-muted-foreground">
                                                        <Mail size={12} />
                                                        {user.email}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>

                                        {/* Role */}
                                        <td className="px-5 py-4">
                                            <span
                                                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                                    roleStyles[user.role] ??
                                                    'bg-gray-100 text-gray-700'
                                                }`}
                                            >
                                                {user.role.replace('_', ' ')}
                                            </span>
                                        </td>

                                        {/* Teacher Verification */}
                                        <td className="px-5 py-4">
                                            {user.role === 'TEACHER' ? (
                                                <div className="space-y-2">
                                                    {verificationStatus ? (
                                                        <span
                                                            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
                                                                verificationStyles[
                                                                    verificationStatus
                                                                ] ??
                                                                'bg-gray-100 text-gray-700'
                                                            }`}
                                                        >
                                                            {verificationStatus ===
                                                                'PENDING' && (
                                                                <Clock
                                                                    size={13}
                                                                />
                                                            )}
                                                            {verificationStatus ===
                                                                'APPROVED' && (
                                                                <CheckCircle2
                                                                    size={13}
                                                                />
                                                            )}
                                                            {verificationStatus ===
                                                                'REJECTED' && (
                                                                <XCircle
                                                                    size={13}
                                                                />
                                                            )}
                                                            {verificationStatus}
                                                        </span>
                                                    ) : (
                                                        <span className="text-xs text-muted-foreground">
                                                            Not available
                                                        </span>
                                                    )}

                                                    {verificationStatus ===
                                                        'PENDING' && (
                                                        <div className="flex items-center gap-2">
                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    handleTeacherStatus(
                                                                        user.id,
                                                                        'APPROVED',
                                                                    )
                                                                }
                                                                className="inline-flex items-center gap-1 rounded-md bg-green-600 px-2.5 py-1.5 text-xs font-medium text-white transition hover:bg-green-700"
                                                            >
                                                                <Check
                                                                    size={13}
                                                                />
                                                                Approve
                                                            </button>

                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    handleTeacherStatus(
                                                                        user.id,
                                                                        'REJECTED',
                                                                    )
                                                                }
                                                                className="inline-flex items-center gap-1 rounded-md bg-red-600 px-2.5 py-1.5 text-xs font-medium text-white transition hover:bg-red-700"
                                                            >
                                                                <Ban
                                                                    size={13}
                                                                />
                                                                Reject
                                                            </button>
                                                        </div>
                                                    )}
                                                </div>
                                            ) : (
                                                <span className="text-xs text-muted-foreground">
                                                    N/A
                                                </span>
                                            )}
                                        </td>

                                        {/* Contact */}
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-2 text-muted-foreground">
                                                <Phone size={14} />
                                                {user.student?.contactNumber ||
                                                    'N/A'}
                                            </div>
                                        </td>

                                        {/* Email Verified */}
                                        <td className="px-5 py-4">
                                            {user.emailVerified ? (
                                                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-green-600">
                                                    <CheckCircle2 size={16} />
                                                    Verified
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-red-600">
                                                    <XCircle size={16} />
                                                    Unverified
                                                </span>
                                            )}
                                        </td>

                                        {/* Status */}
                                        <td className="px-5 py-4">
                                            <span
                                                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                                    statusStyles[user.status] ??
                                                    'bg-gray-100 text-gray-700'
                                                }`}
                                            >
                                                {user.status}
                                            </span>
                                        </td>

                                        {/* Joined Date */}
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-2 text-muted-foreground">
                                                <CalendarDays size={15} />
                                                {new Date(
                                                    user.createdAt,
                                                ).toLocaleDateString('en-GB', {
                                                    day: '2-digit',
                                                    month: 'short',
                                                    year: 'numeric',
                                                })}
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}

                            {paginatedUsers.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={7}
                                        className="px-5 py-16 text-center"
                                    >
                                        <UsersIcon
                                            size={36}
                                            className="mx-auto mb-3 text-muted-foreground"
                                        />
                                        <h3 className="font-semibold">
                                            No users found
                                        </h3>
                                        <p className="mt-1 text-sm text-muted-foreground">
                                            Try another search term or filter.
                                        </p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="flex flex-col items-center justify-between gap-4 border-t p-4 sm:flex-row">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span>Rows per page</span>
                        <select
                            value={pageSize}
                            onChange={(event) =>
                                handlePageSize(Number(event.target.value))
                            }
                            className="h-9 rounded-lg border bg-background px-2 text-sm text-foreground outline-none"
                        >
                            <option value={5}>5</option>
                            <option value={10}>10</option>
                            <option value={20}>20</option>
                            <option value={50}>50</option>
                        </select>
                    </div>

                    <div className="flex items-center gap-1">
                        <button
                            type="button"
                            onClick={() =>
                                setCurrentPage((prev) => Math.max(1, prev - 1))
                            }
                            disabled={currentPage <= 1}
                            className="flex size-9 items-center justify-center rounded-lg border transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
                            aria-label="Previous page"
                        >
                            <ChevronLeft size={18} />
                        </button>

                        {getPageNumbers().map((page) => (
                            <button
                                key={page}
                                type="button"
                                onClick={() => setCurrentPage(page)}
                                aria-current={
                                    currentPage === page ? 'page' : undefined
                                }
                                className={`size-9 rounded-lg border text-sm font-medium transition ${
                                    currentPage === page
                                        ? 'border-blue-600 bg-blue-600 text-white'
                                        : 'hover:bg-muted'
                                }`}
                            >
                                {page}
                            </button>
                        ))}

                        <button
                            type="button"
                            onClick={() =>
                                setCurrentPage((prev) =>
                                    Math.min(totalPages, prev + 1),
                                )
                            }
                            disabled={
                                currentPage >= totalPages || totalPages === 0
                            }
                            className="flex size-9 items-center justify-center rounded-lg border transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
                            aria-label="Next page"
                        >
                            <ChevronRight size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GetAllUsers;
