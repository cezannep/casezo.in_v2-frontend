'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { AlertCircle, RefreshCw, ArrowLeft } from 'lucide-react';

interface ErrorPageProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <main className="flex min-h-dvh flex-col bg-white md:flex-row">
            <section className="flex min-h-[180px] items-center justify-center px-6 md:w-[56.25%]">
                <Link
                    href="/"
                    className="font-sans text-[56px] font-bold leading-none tracking-[-0.055em] text-black lg:text-[100px] xl:text-[116px]"
                >
                    casezo<span className="text-[#987B40]">.in</span>
                </Link>
            </section>

            <section className="flex flex-1 flex-col items-center bg-black px-6 py-16 text-white md:w-[43.75%] md:pt-[9.5vh]">
                <p className="text-center font-serif text-2xl font-semibold leading-snug lg:text-[32px]">
                    Every Challenge Has a Solution.
                    <br />
                    Let&apos;s Get Back on Track.
                </p>

                <div className="mt-16 flex w-full max-w-[296px] flex-col items-center text-center">
                    <AlertCircle
                        size={64}
                        strokeWidth={1.25}
                        className="text-[#987B40]"
                        aria-hidden="true"
                    />

                    <h1 className="mt-6 font-serif text-5xl font-bold lg:text-[58px]">
                        Something Went Wrong
                    </h1>

                    <p className="mt-6 text-sm leading-6 text-neutral-400">
                        We encountered an unexpected error. Please try again
                        or return to the home page.
                    </p>

                    <button
                        type="button"
                        onClick={reset}
                        className="mt-8 flex h-11 w-full items-center justify-center gap-2 rounded-[9px] border border-white bg-white text-xs font-semibold text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                        <RefreshCw size={16} />
                        TRY AGAIN
                    </button>

                    <div className="my-5 flex w-full items-center gap-2 text-xs text-neutral-300">
                        <span className="h-px flex-1 bg-neutral-500" />
                        Or
                        <span className="h-px flex-1 bg-neutral-500" />
                    </div>

                    <Link
                        href="/"
                        className="flex h-11 w-full items-center justify-center gap-2 rounded-[9px] border border-white bg-[#987B40] text-xs font-semibold text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                        <ArrowLeft size={16} />
                        BACK TO HOME
                    </Link>

                    <p className="mt-16 text-xs text-neutral-400">
                        Casezo.in — Lead Every Case with Confidence.
                    </p>
                </div>
            </section>
        </main>
    );
}
