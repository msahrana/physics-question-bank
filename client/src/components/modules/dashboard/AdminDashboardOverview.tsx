'use client';

import Link from 'next/link';

import {
    Users,
    GraduationCap,
    BookOpen,
    ClipboardList,
    TrendingUp,
    ArrowUpRight,
    Plus,
    FileQuestion,
    UserPlus,
    BookPlus,
    Clock,
    CheckCircle2,
    MoreHorizontal,
    Eye,
    ShieldCheck,
} from 'lucide-react';

const stats = [
    {
        title: 'Total Students',
        value: '2,450',
        change: '+12.5%',
        positive: true,
        description: 'Compared to last month',
        icon: Users,
        color: 'blue',
        href: '/admin/students',
    },
    {
        title: 'Total Teachers',
        value: '48',
        change: '+8.2%',
        positive: true,
        description: 'Compared to last month',
        icon: GraduationCap,
        color: 'violet',
        href: '/admin/teachers',
    },
    {
        title: 'Total Courses',
        value: '34',
        change: '+4.3%',
        positive: true,
        description: 'Compared to last month',
        icon: BookOpen,
        color: 'emerald',
        href: '/admin/courses',
    },
    {
        title: 'Total Questions',
        value: '12,850',
        change: '+18.6%',
        positive: true,
        description: 'Compared to last month',
        icon: ClipboardList,
        color: 'orange',
        href: '/admin/mcq-questions',
    },
];

const activities = [
    {
        title: 'New student registered',
        description: 'A new student joined Physics Academy.',
        time: '5 minutes ago',
        icon: UserPlus,
        color: 'blue',
    },
    {
        title: 'New course created',
        description: 'HSC Physics 2nd Paper was added.',
        time: '35 minutes ago',
        icon: BookPlus,
        color: 'emerald',
    },
    {
        title: 'New questions added',
        description: '25 MCQ questions were added.',
        time: '1 hour ago',
        icon: FileQuestion,
        color: 'violet',
    },
    {
        title: 'Teacher account updated',
        description: 'Teacher profile information was updated.',
        time: '3 hours ago',
        icon: GraduationCap,
        color: 'orange',
    },
];

const quickActions = [
    {
        title: 'Add Course',
        description: 'Create a new physics course',
        href: '/admin/courses/create',
        icon: BookPlus,
        color: 'blue',
    },
    {
        title: 'Add Questions',
        description: 'Add MCQ, CQ or short questions',
        href: '/admin/mcq-questions/create',
        icon: FileQuestion,
        color: 'violet',
    },
    {
        title: 'Manage Students',
        description: 'View and manage students',
        href: '/admin/students',
        icon: Users,
        color: 'emerald',
    },
    {
        title: 'Manage Teachers',
        description: 'View teacher accounts',
        href: '/admin/teachers',
        icon: GraduationCap,
        color: 'orange',
    },
];

const courseData = [
    { name: 'SSC Physics', students: 1250, percentage: 85 },
    { name: 'HSC Physics 1st Paper', students: 780, percentage: 65 },
    { name: 'HSC Physics 2nd Paper', students: 420, percentage: 40 },
];

const questionData = [
    {
        name: 'MCQ Questions',
        count: '7,250',
        percentage: 56,
        color: 'bg-blue-500',
    },
    {
        name: 'CQ Questions',
        count: '3,450',
        percentage: 27,
        color: 'bg-violet-500',
    },
    {
        name: 'Short Questions',
        count: '2,150',
        percentage: 17,
        color: 'bg-emerald-500',
    },
];

const colors: Record<string, string> = {
    blue: 'bg-blue-50 text-blue-600',
    violet: 'bg-violet-50 text-violet-600',
    emerald: 'bg-emerald-50 text-emerald-600',
    orange: 'bg-orange-50 text-orange-600',
};

export default function AdminDashboardOverview() {
    return (
        <div className="min-h-screen space-y-7 bg-gray-50/70 p-4 sm:p-6 lg:p-8">
            {/* Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <div className="mb-1 flex items-center gap-2">
                        <ShieldCheck className="h-5 w-5 text-blue-600" />
                        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                            Administration
                        </span>
                    </div>

                    <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                        Dashboard Overview
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        Welcome back! Here&apos;s what&apos;s happening with
                        Physics Academy.
                    </p>
                </div>

                <Link
                    href="/admin/courses/create"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
                >
                    <Plus className="h-4 w-4" />
                    Create New Course
                </Link>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <Link
                            href={stat.href}
                            key={stat.title}
                            className="group rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                        >
                            <div className="flex items-center justify-between">
                                <div
                                    className={`rounded-xl p-3 ${colors[stat.color]}`}
                                >
                                    <Icon className="h-6 w-6" />
                                </div>

                                <ArrowUpRight className="h-5 w-5 text-gray-400 transition group-hover:text-blue-600" />
                            </div>

                            <div className="mt-5">
                                <p className="text-sm font-medium text-gray-500">
                                    {stat.title}
                                </p>

                                <div className="mt-2 flex flex-wrap items-end gap-3">
                                    <h2 className="text-3xl font-bold tracking-tight text-gray-900">
                                        {stat.value}
                                    </h2>

                                    <span className="mb-1 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-600">
                                        <TrendingUp className="h-3 w-3" />
                                        {stat.change}
                                    </span>
                                </div>

                                <p className="mt-2 text-xs text-gray-400">
                                    {stat.description}
                                </p>
                            </div>
                        </Link>
                    );
                })}
            </div>

            {/* Analytics */}
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
                {/* Enrollment Chart */}
                <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm xl:col-span-2">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h2 className="text-lg font-bold text-gray-900">
                                Student Enrollment
                            </h2>
                            <p className="mt-1 text-sm text-gray-500">
                                Monthly student enrollment overview
                            </p>
                        </div>

                        <select
                            aria-label="Enrollment chart period"
                            className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-600 outline-none focus:border-blue-500"
                            defaultValue="2026"
                        >
                            <option value="2026">2026</option>
                            <option value="2025">2025</option>
                        </select>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-5">
                        <div>
                            <p className="text-sm text-gray-500">
                                Total enrollments
                            </p>
                            <h3 className="mt-1 text-3xl font-bold text-gray-900">
                                2,450
                            </h3>
                        </div>

                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-600">
                            <TrendingUp className="h-3 w-3" />
                            12.5%
                        </span>
                    </div>

                    {/* CSS Bar Chart */}
                    <div className="mt-8">
                        <div className="flex h-56 items-end justify-between gap-2 border-b border-gray-100 pb-2 sm:gap-4">
                            {[
                                { month: 'Jan', height: 35 },
                                { month: 'Feb', height: 48 },
                                { month: 'Mar', height: 42 },
                                { month: 'Apr', height: 65 },
                                { month: 'May', height: 55 },
                                { month: 'Jun', height: 78 },
                                { month: 'Jul', height: 62 },
                                { month: 'Aug', height: 90 },
                                { month: 'Sep', height: 72 },
                                { month: 'Oct', height: 100 },
                                { month: 'Nov', height: 82 },
                                { month: 'Dec', height: 95 },
                            ].map((item) => (
                                <div
                                    key={item.month}
                                    className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                                >
                                    <div
                                        className="w-full max-w-9 rounded-t-md bg-blue-500 transition-all hover:bg-blue-700"
                                        style={{ height: `${item.height}%` }}
                                        title={`${item.month}: ${item.height}%`}
                                    />
                                    <span className="text-[10px] font-medium text-gray-400 sm:text-xs">
                                        {item.month}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <p className="mt-4 text-xs text-gray-400">
                        Illustrative enrollment data. Connect your analytics API
                        for actual results.
                    </p>
                </div>

                {/* Question Distribution */}
                <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                    <div>
                        <h2 className="text-lg font-bold text-gray-900">
                            Question Bank
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            Questions by category
                        </p>
                    </div>

                    <div className="mt-7 space-y-6">
                        {questionData.map((item) => (
                            <div key={item.name}>
                                <div className="mb-2 flex items-center justify-between gap-2">
                                    <span className="text-sm font-medium text-gray-600">
                                        {item.name}
                                    </span>
                                    <span className="text-sm font-bold text-gray-900">
                                        {item.count}
                                    </span>
                                </div>

                                <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">
                                    <div
                                        className={`h-full rounded-full ${item.color}`}
                                        style={{ width: `${item.percentage}%` }}
                                    />
                                </div>

                                <p className="mt-1 text-right text-xs text-gray-400">
                                    {item.percentage}%
                                </p>
                            </div>
                        ))}
                    </div>

                    <Link
                        href="/admin/mcq-questions"
                        className="mt-8 flex items-center justify-center gap-2 rounded-xl border border-gray-200 py-3 text-sm font-semibold text-gray-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                    >
                        <Eye className="h-4 w-4" />
                        View Question Bank
                    </Link>
                </div>
            </div>

            {/* Bottom Section */}
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
                {/* Course Performance */}
                <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-lg font-bold text-gray-900">
                                Popular Courses
                            </h2>
                            <p className="mt-1 text-sm text-gray-500">
                                Student enrollment by course
                            </p>
                        </div>
                        <BookOpen className="h-5 w-5 text-gray-400" />
                    </div>

                    <div className="mt-6 space-y-6">
                        {courseData.map((course) => (
                            <div key={course.name}>
                                <div className="mb-2 flex justify-between gap-3">
                                    <span className="text-sm font-semibold text-gray-700">
                                        {course.name}
                                    </span>
                                    <span className="shrink-0 text-sm font-bold text-gray-900">
                                        {course.students.toLocaleString()}
                                    </span>
                                </div>

                                <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                                    <div
                                        className="h-full rounded-full bg-blue-500"
                                        style={{
                                            width: `${course.percentage}%`,
                                        }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    <Link
                        href="/admin/courses"
                        className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
                    >
                        View all courses
                        <ArrowUpRight className="h-4 w-4" />
                    </Link>
                </div>

                {/* Recent Activities */}
                <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm xl:col-span-2">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-lg font-bold text-gray-900">
                                Recent Activities
                            </h2>
                            <p className="mt-1 text-sm text-gray-500">
                                Latest activities across your platform
                            </p>
                        </div>

                        <button
                            type="button"
                            aria-label="More activity options"
                            className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100"
                        >
                            <MoreHorizontal className="h-5 w-5" />
                        </button>
                    </div>

                    <div className="mt-5 divide-y divide-gray-100">
                        {activities.map((activity) => {
                            const Icon = activity.icon;

                            return (
                                <div
                                    key={activity.title}
                                    className="flex items-start gap-4 py-4"
                                >
                                    <div
                                        className={`rounded-xl p-3 ${colors[activity.color]}`}
                                    >
                                        <Icon className="h-5 w-5" />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <h3 className="text-sm font-semibold text-gray-800">
                                            {activity.title}
                                        </h3>
                                        <p className="mt-1 text-xs text-gray-500">
                                            {activity.description}
                                        </p>
                                        <span className="mt-2 inline-flex items-center gap-1 text-xs text-gray-400">
                                            <Clock className="h-3 w-3" />
                                            {activity.time}
                                        </span>
                                    </div>

                                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-500" />
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div>
                <div className="mb-4">
                    <h2 className="text-lg font-bold text-gray-900">
                        Quick Actions
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Frequently used administrative operations
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {quickActions.map((action) => {
                        const Icon = action.icon;

                        return (
                            <Link
                                key={action.title}
                                href={action.href}
                                className="group flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition hover:border-blue-200 hover:shadow-md"
                            >
                                <div
                                    className={`rounded-xl p-3 ${colors[action.color]}`}
                                >
                                    <Icon className="h-6 w-6" />
                                </div>

                                <div className="min-w-0 flex-1">
                                    <h3 className="text-sm font-bold text-gray-800 group-hover:text-blue-600">
                                        {action.title}
                                    </h3>
                                    <p className="mt-1 text-xs text-gray-500">
                                        {action.description}
                                    </p>
                                </div>

                                <ArrowUpRight className="h-4 w-4 shrink-0 text-gray-400 group-hover:text-blue-600" />
                            </Link>
                        );
                    })}
                </div>
            </div>

            {/* Footer */}
            <div className="flex flex-col justify-between gap-2 border-t border-gray-200 pt-5 text-xs text-gray-400 sm:flex-row">
                <p>© 2026 Physics Academy. All rights reserved.</p>
                <p>Empowering Students Through Education.</p>
            </div>
        </div>
    );
}
