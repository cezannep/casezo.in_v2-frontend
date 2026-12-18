'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, House } from 'lucide-react';

export default function NotFound() {
    const router = useRouter();

    return (
        <main className="flex min-h-dvh flex-col bg-white md:flex-row">

            <section className="flex flex-1 flex-col items-center justify-center bg-black px-6 py-16 text-center text-white md:w-[43.75%]">
                <p className="font-serif text-2xl leading-snug md:text-[30px]">
                    Every Case Has a Direction.
                    <br />
                    Let&apos;s Find Yours.
                </p>

                <div className="mt-12 w-full max-w-[296px]">
                    <p className="font-serif text-[clamp(6rem,12vw,11rem)] font-bold leading-none text-[#987B40]">
                        404
                    </p>

                    <h1 className="mt-5 whitespace-nowrap font-serif text-3xl font-bold md:text-[38px]">
                        Page Not Found
                    </h1>

                    <p className="mt-5 text-sm leading-relaxed text-[#aaa]">
                        The page you are looking for does not exist or may have been moved.
                    </p>

                    <Link
                        href="/"
                        className="mt-8 flex h-11 w-full items-center justify-center gap-2 rounded-[9px] bg-white text-xs font-semibold text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                        <House size={16} />
                        BACK TO HOME
                    </Link>

                    <div className="my-5 flex items-center gap-2 text-xs text-gray-300">
                        <span className="h-px flex-1 bg-gray-400" />
                        Or
                        <span className="h-px flex-1 bg-gray-400" />
                    </div>

                    <button
                        type="button"
                        onClick={() => router.back()}
                        className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-[9px] border border-white bg-[#987B40] text-xs font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                        <ArrowLeft size={16} />
                        GO BACK
                    </button>
                </div>

                <p className="mt-16 text-xs text-[#aaa]">
                    Casezo.in — Lead Every Case with Confidence.
                </p>
            </section>
            <section className="flex items-center justify-center px-6 py-12 md:w-[56.25%] md:py-0">
                <Link
                    href="/"
                    className="font-sans text-[clamp(3rem,8vw,7.5rem)] font-bold leading-none tracking-[-0.06em] text-black"
                >
                    casezo<span className="text-[#987B40]">.in</span>
                </Link>
            </section>
            
        </main>
    );
}
