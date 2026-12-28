'use client';

import { useEffect } from 'react';
import { AlertCircle, House, RefreshCw } from 'lucide-react';
import EvidenceMatch from '@/app/components/common/EvidenceMatch';
import './globals.css';

interface GlobalErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
    useEffect(() => {
        console.error('Global error boundary caught:', error);
    }, [error]);

    return (
        <html lang="en" className="h-full antialiased">
            <body className="min-h-full bg-white text-black">
                <main className="flex min-h-dvh flex-col bg-white md:flex-row">
                    <section className="flex flex-1 flex-col items-center justify-center bg-black px-6 py-14 text-center text-white md:w-[43.75%]">
                        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                        <a
                            href="/"
                            className="mb-8 font-sans text-4xl font-bold leading-none tracking-[-0.06em] text-white md:text-5xl"
                        >
                            casezo<span className="text-[#987B40]">.in</span>
                        </a>

                        <p className="font-serif text-2xl leading-snug md:text-[30px]">
                            Every Challenge Has a Solution.
                            <br />
                            Let&apos;s Get Back on Track.
                        </p>

                        <div className="mt-10 flex w-full max-w-[300px] flex-col items-center">
                            <AlertCircle
                                size={56}
                                strokeWidth={1.35}
                                className="text-[#987B40]"
                                aria-hidden="true"
                            />

                            <h1 className="mt-5 font-serif text-3xl font-bold md:text-[36px]">
                                Something Went Wrong
                            </h1>

                            <p className="mt-4 text-sm leading-relaxed text-[#aaa]">
                                A critical error occurred while loading the application.
                                Please try again or return to the home page.
                            </p>

                            {error.digest && (
                                <p className="mt-4 rounded-md border border-neutral-800 bg-neutral-950 px-3 py-1.5 font-mono text-[11px] text-neutral-400">
                                    Ref: {error.digest}
                                </p>
                            )}

                            <button
                                type="button"
                                onClick={() => reset()}
                                className="mt-8 flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-[9px] bg-white text-xs font-semibold text-black transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                            >
                                <RefreshCw size={16} aria-hidden="true" />
                                TRY AGAIN
                            </button>

                            <div className="my-5 flex w-full items-center gap-2 text-xs text-gray-300">
                                <span className="h-px flex-1 bg-gray-400" />
                                Or
                                <span className="h-px flex-1 bg-gray-400" />
                            </div>

                            {/* Use plain <a> for a full reload out of a broken root layout/router */}
                            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                            <a
                                href="/"
                                className="flex h-11 w-full items-center justify-center gap-2 rounded-[9px] border border-white bg-[#987B40] text-xs font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                            >
                                <House size={16} aria-hidden="true" />
                                BACK TO HOME
                            </a>
                        </div>

                        <p className="mt-14 text-xs text-[#aaa]">
                            Casezo.in — Lead Every Case with Confidence.
                        </p>
                    </section>

                    <section className="flex flex-col items-center justify-center gap-8 px-6 py-12 md:w-[56.25%] md:px-10 md:py-10">
                        <div className="text-center">
                            <h2 className="font-serif text-4xl font-bold tracking-tight text-black sm:text-5xl">
                                Can you crack the <span className="text-[#987B40]">case?</span>
                            </h2>
                            <p className="mt-3 text-sm text-neutral-500 sm:text-base">
                                Match all four pairs of evidence in as few moves as possible.
                            </p>
                        </div>

                        <EvidenceMatch />
                    </section>
                </main>
            </body>
        </html>
    );
}
