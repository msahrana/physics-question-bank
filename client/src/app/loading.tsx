import { Loader2 } from 'lucide-react';

const GlobalLoading = () => {
    return (
        <div
            className="
            relative flex min-h-screen w-full
            items-center justify-center
            overflow-hidden px-4
            bg-linear-to-br
            from-blue-50 via-indigo-50 to-slate-100
            dark:from-slate-950
            dark:via-blue-950
            dark:to-slate-900
        "
        >
            {/* Background Effects */}

            <div
                className="
                absolute -left-20 top-10
                h-72 w-72 rounded-full
                bg-blue-400/20 blur-3xl
                animate-pulse
            "
            />

            <div
                className="
                absolute -bottom-20 -right-20
                h-80 w-80 rounded-full
                bg-indigo-400/20 blur-3xl
                animate-pulse
            "
            />

            {/* Main Loading Content */}

            <div
                className="
                relative z-10 flex w-full max-w-md
                flex-col items-center
                space-y-7 text-center
            "
            >
                {/* Animated Atom */}

                <div className="relative flex h-24 w-24 items-center justify-center">
                    {/* Circular Loading Ring */}
                    <div className="relative flex h-24 w-24 items-center justify-center">
                        <div className="absolute inset-0 rounded-full border-2 border-blue-200 border-t-blue-600 animate-spin" />

                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-linear-to-br from-blue-600 to-indigo-700 shadow-xl shadow-blue-500/30">
                            <span className="whitespace-nowrap text-white text-lg font-extrabold italic">
                                E = mc<sup className="text-[10px]">2</sup>
                            </span>
                        </div>
                    </div>
                </div>

                {/* Academy Branding */}

                <div className="space-y-2">
                    <h1
                        className="
                        bg-linear-to-r
                        from-blue-700 via-indigo-600 to-cyan-600
                        bg-clip-text text-3xl font-extrabold
                        tracking-tight text-transparent sm:text-4xl
                    "
                    >
                        Rana Physics Academy
                    </h1>

                    <p
                        className="
                        text-sm font-medium tracking-wide
                        text-slate-500 dark:text-slate-400
                    "
                    >
                        Beyond Questions, Towards Excellence.
                    </p>
                </div>

                {/* Loading Text */}

                <div className="flex flex-col items-center gap-3">
                    <Loader2
                        className="
                        h-7 w-7 animate-spin
                        text-blue-600 dark:text-blue-400
                    "
                    />

                    <h2
                        className="
                        text-lg font-semibold
                        text-slate-800 dark:text-slate-100
                    "
                    >
                        Loading...
                    </h2>

                    <p
                        className="
                        text-sm text-slate-500 dark:text-slate-400
                    "
                    >
                        Preparing your learning experience
                    </p>
                </div>

                {/* Progress Bar */}

                <div
                    className="
                    h-1.5 w-48 overflow-hidden
                    rounded-full bg-blue-100 dark:bg-slate-700
                "
                >
                    <div
                        className="
                        h-full w-2/5 rounded-full
                        bg-linear-to-r
                        from-blue-600 via-indigo-500 to-cyan-400
                        animate-loading-progress
                    "
                    />
                </div>

                {/* Footer */}

                <p
                    className="
                    text-xs font-medium tracking-widest
                    text-slate-400
                "
                >
                    LEARN <span className="text-blue-500">•</span>
                    PRACTICE <span className="text-blue-500">•</span>
                    EXCEL
                </p>
            </div>
        </div>
    );
};

export default GlobalLoading;
