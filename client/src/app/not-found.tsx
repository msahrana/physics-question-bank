'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Home, SearchX, Atom, BookOpen } from 'lucide-react';

import { Button } from '@/components/ui/button';

export default function NotFound() {
    const router = useRouter();

    return (
        <main
            className="
            relative flex min-h-screen
            items-center justify-center
            overflow-hidden px-6 py-12
            bg-linear-to-br
            from-blue-50 via-indigo-50 to-slate-100
            dark:from-slate-950
            dark:via-blue-950
            dark:to-slate-900
        "
        >
            {/* Background Decorations */}

            <div
                className="
                absolute -left-24 top-10
                h-72 w-72 rounded-full
                bg-blue-400/20 blur-3xl
                animate-pulse
            "
            />

            <div
                className="
                absolute -bottom-24 -right-20
                h-80 w-80 rounded-full
                bg-indigo-400/20 blur-3xl
                animate-pulse
            "
            />

            <div
                className="
                absolute right-[15%] top-[15%]
                text-blue-300/30
                dark:text-blue-400/10
            "
            >
                <Atom className="h-28 w-28 animate-[spin_20s_linear_infinite]" />
            </div>

            {/* Main Content */}

            <div
                className="
                relative z-10 mx-auto
                w-full max-w-2xl text-center
            "
            >
                {/* Error Icon */}

                <div
                    className="
                    relative mx-auto flex
                    h-24 w-24 items-center
                    justify-center rounded-3xl
                    border border-blue-100
                    bg-white/80 shadow-xl
                    shadow-blue-500/10 backdrop-blur
                    dark:border-slate-700
                    dark:bg-slate-900/80
                "
                >
                    <SearchX
                        className="
                        h-12 w-12
                        text-blue-600
                        dark:text-blue-400
                    "
                    />

                    <span
                        className="
                        absolute -right-2 -top-2
                        h-5 w-5 rounded-full
                        border-4 border-white
                        bg-red-600
                        dark:border-slate-900
                    "
                    />
                </div>

                {/* 404 Number */}

                <h1
                    className="
                    mt-8
                    bg-linear-to-r
                    from-blue-700
                    via-indigo-600
                    to-cyan-600
                    bg-clip-text
                    text-8xl font-black
                    tracking-tighter
                    text-transparent
                    sm:text-9xl
                "
                >
                    4 <span className="text-red-600">0</span>4
                </h1>

                {/* Heading */}

                <h2
                    className="
                    mt-5 text-2xl
                    font-extrabold tracking-tight
                    text-slate-900
                    sm:text-3xl
                    dark:text-white
                "
                >
                    Page Not Found
                    <span className="text-red-600">!</span>
                </h2>

                {/* Description */}

                <p
                    className="
                    mx-auto mt-4 max-w-lg
                    text-sm leading-7
                    text-slate-500
                    sm:text-base
                    dark:text-slate-400
                "
                >
                    Oops! It looks like this page has gone missing. The page you
                    are looking for may have been moved, deleted, or the URL
                    might be incorrect.
                </p>

                {/* Small Message */}

                <div
                    className="
                    mx-auto mt-7 flex
                    max-w-md items-center
                    justify-center gap-2
                    rounded-xl border
                    border-blue-100
                    bg-blue-50/70
                    px-4 py-3
                    text-sm text-blue-700
                    dark:border-blue-900
                    dark:bg-blue-950/40
                    dark:text-blue-300
                "
                >
                    <BookOpen className="h-4 w-4 shrink-0" />
                    <span>Let's get you back to learning!</span>
                </div>

                {/* Action Buttons */}

                <div
                    className="
                    mt-9 flex flex-col
                    items-center justify-center
                    gap-3 sm:flex-row
                "
                >
                    <Button
                        size="lg"
                        className="
                            w-full gap-2
                            bg-blue-600
                            font-semibold
                            shadow-lg shadow-blue-500/20
                            hover:bg-blue-700
                            sm:w-auto
                        "
                    >
                        <Link className="flex" href="/">
                            <Home className="h-4 w-4" />
                            Back to Home
                        </Link>
                    </Button>

                    <Button
                        variant="outline"
                        size="lg"
                        onClick={() => router.back()}
                        className="
                            w-full gap-2
                            border-slate-300
                            bg-white/70
                            font-semibold
                            hover:bg-slate-100
                            dark:border-slate-700
                            dark:bg-slate-900/70
                            dark:hover:bg-slate-800
                            sm:w-auto
                        "
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Go Back
                    </Button>
                </div>

                {/* Footer */}

                <div className="mt-14 space-y-2">
                    <h3
                        className="
                        text-sm font-bold
                        tracking-wide
                        text-slate-700
                        dark:text-slate-200
                    "
                    >
                        Rana Physics Academy
                    </h3>

                    <p
                        className="
                        text-xs text-slate-400
                        dark:text-slate-500
                    "
                    >
                        Beyond Questions, Towards Excellence.
                    </p>
                </div>
            </div>
        </main>
    );
}
