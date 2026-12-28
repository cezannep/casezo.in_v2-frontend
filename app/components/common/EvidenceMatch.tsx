'use client';

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Briefcase, FileText, Gavel, Hand, RotateCcw, Scale } from 'lucide-react';

const BEST_STORAGE_KEY = 'casezo_evidence_match_best';

function subscribeToBestStorage(callback: () => void) {
    window.addEventListener('storage', callback);
    return () => window.removeEventListener('storage', callback);
}

function getBestSnapshot(): number {
    try {
        const stored = window.localStorage.getItem(BEST_STORAGE_KEY);
        if (!stored) return 0;
        const parsed = Number.parseInt(stored, 10);
        return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
    } catch {
        return 0;
    }
}

function getBestServerSnapshot(): number {
    return 0;
}

type EvidenceKey = 'scale' | 'gavel' | 'briefcase' | 'file';

interface EvidenceDef {
    key: EvidenceKey;
    label: string;
}

const EVIDENCE_TYPES: EvidenceDef[] = [
    { key: 'scale', label: 'Scales' },
    { key: 'gavel', label: 'Gavel' },
    { key: 'briefcase', label: 'Brief' },
    { key: 'file', label: 'File' },
];

interface CardItem {
    id: number;
    key: EvidenceKey;
    label: string;
    isMatched: boolean;
}

// Deterministic initial order for SSR hydration safety; replays shuffle randomly.
const INITIAL_ORDER: EvidenceKey[] = [
    'gavel',
    'file',
    'scale',
    'briefcase',
    'file',
    'scale',
    'briefcase',
    'gavel',
];

function createInitialDeck(): CardItem[] {
    return INITIAL_ORDER.map((key, index) => {
        const def = EVIDENCE_TYPES.find((item) => item.key === key)!;
        return {
            id: index,
            key: def.key,
            label: def.label,
            isMatched: false,
        };
    });
}

function createShuffledDeck(): CardItem[] {
    const pairs: EvidenceDef[] = [...EVIDENCE_TYPES, ...EVIDENCE_TYPES];
    for (let i = pairs.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pairs[i], pairs[j]] = [pairs[j], pairs[i]];
    }
    return pairs.map((def, index) => ({
        id: index,
        key: def.key,
        label: def.label,
        isMatched: false,
    }));
}

function EvidenceIcon({ type, matched }: { type: EvidenceKey; matched: boolean }) {
    const className = matched ? 'text-[#987B40]' : 'text-black';
    switch (type) {
        case 'scale':
            return <Scale size={38} strokeWidth={1.6} className={className} aria-hidden="true" />;
        case 'gavel':
            return <Gavel size={38} strokeWidth={1.6} className={className} aria-hidden="true" />;
        case 'briefcase':
            return <Briefcase size={38} strokeWidth={1.6} className={className} aria-hidden="true" />;
        case 'file':
            return <FileText size={38} strokeWidth={1.6} className={className} aria-hidden="true" />;
    }
}

export default function EvidenceMatch() {
    const [cards, setCards] = useState<CardItem[]>(createInitialDeck);
    const [flippedIds, setFlippedIds] = useState<number[]>([]);
    const [moves, setMoves] = useState(0);
    const [isLocked, setIsLocked] = useState(false);
    const [announcement, setAnnouncement] = useState('');

    const storedBest = useSyncExternalStore(
        subscribeToBestStorage,
        getBestSnapshot,
        getBestServerSnapshot
    );
    const [sessionBest, setSessionBest] = useState(0);
    const bestMoves =
        storedBest > 0 && sessionBest > 0
            ? Math.min(storedBest, sessionBest)
            : Math.max(storedBest, sessionBest);

    const mismatchTimerRef = useRef<number | null>(null);

    useEffect(() => {
        return () => {
            if (mismatchTimerRef.current !== null) {
                window.clearTimeout(mismatchTimerRef.current);
            }
        };
    }, []);

    const matchedPairs = cards.filter((card) => card.isMatched).length / 2;
    const isComplete = matchedPairs === EVIDENCE_TYPES.length;

    const handleReset = useCallback(() => {
        if (mismatchTimerRef.current !== null) {
            window.clearTimeout(mismatchTimerRef.current);
            mismatchTimerRef.current = null;
        }
        setCards(createShuffledDeck());
        setFlippedIds([]);
        setMoves(0);
        setIsLocked(false);
        setAnnouncement('Deck shuffled. Match all 4 evidence pairs.');
    }, []);

    const handleCardClick = useCallback(
        (id: number) => {
            if (isLocked || flippedIds.includes(id)) return;

            const clicked = cards.find((card) => card.id === id);
            if (!clicked || clicked.isMatched) return;

            if (flippedIds.length === 0) {
                setFlippedIds([id]);
                setAnnouncement(`${clicked.label} flipped.`);
                return;
            }

            const firstId = flippedIds[0];
            const firstCard = cards.find((card) => card.id === firstId);
            if (!firstCard) return;

            const nextFlipped = [firstId, id];
            const nextMoves = moves + 1;
            setFlippedIds(nextFlipped);
            setMoves(nextMoves);

            if (firstCard.key === clicked.key) {
                const updatedCards = cards.map((card) =>
                    card.id === firstId || card.id === id ? { ...card, isMatched: true } : card
                );
                setCards(updatedCards);
                setFlippedIds([]);

                const allMatched = updatedCards.every((card) => card.isMatched);
                if (allMatched) {
                    setAnnouncement(`Case closed in ${nextMoves} moves.`);
                    const isNewBest = bestMoves === 0 || nextMoves < bestMoves;
                    if (isNewBest) {
                        setSessionBest(nextMoves);
                        try {
                            window.localStorage.setItem(BEST_STORAGE_KEY, String(nextMoves));
                        } catch {
                            // Ignore storage errors
                        }
                    }
                } else {
                    setAnnouncement(`Matched ${clicked.label}.`);
                }
            } else {
                setIsLocked(true);
                setAnnouncement(`${firstCard.label} and ${clicked.label} do not match.`);
                mismatchTimerRef.current = window.setTimeout(() => {
                    setFlippedIds([]);
                    setIsLocked(false);
                    mismatchTimerRef.current = null;
                }, 650);
            }
        },
        [bestMoves, cards, flippedIds, isLocked, moves]
    );

    return (
        <div className="flex w-full max-w-[560px] flex-col items-center gap-5 select-none">
            {/* Header strip */}
            <div className="flex w-full items-center justify-between text-sm text-neutral-500">
                <span className="font-medium tracking-[0.12em] uppercase text-neutral-400">
                    Evidence Match
                </span>
                <div className="flex items-center gap-4 tabular-nums">
                    <span>
                        Moves <strong className="font-semibold text-[#987B40]">{moves}</strong>
                    </span>
                    {bestMoves > 0 && (
                        <span className="text-neutral-400">
                            Best <strong className="font-semibold text-black">{bestMoves}</strong>
                        </span>
                    )}
                </div>
            </div>

            {/* 4x2 Card Grid */}
            <div
                className="grid w-full grid-cols-4 gap-3 sm:gap-4"
                role="group"
                aria-label="Evidence matching cards"
            >
                {cards.map((card, index) => {
                    const isFlipped = card.isMatched || flippedIds.includes(card.id);

                    return (
                        <button
                            key={card.id}
                            type="button"
                            onClick={() => handleCardClick(card.id)}
                            disabled={card.isMatched}
                            aria-label={
                                card.isMatched
                                    ? `${card.label} evidence card, matched`
                                    : isFlipped
                                      ? `${card.label} evidence card, revealed`
                                      : `Hidden evidence card ${index + 1}`
                            }
                            style={{ perspective: '1000px', WebkitTapHighlightColor: 'transparent' }}
                            className={`group relative aspect-square w-full rounded-2xl border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#987B40] ${
                                card.isMatched ? 'cursor-default' : 'cursor-pointer'
                            }`}
                        >
                            <div
                                style={{ transformStyle: 'preserve-3d' }}
                                className={`relative h-full w-full transition-transform duration-300 ease-out motion-reduce:transition-none ${
                                    isFlipped ? '[transform:rotateY(180deg)]' : ''
                                }`}
                            >
                                {/* Card Back (face-down) */}
                                <div
                                    style={{ backfaceVisibility: 'hidden' }}
                                    className="absolute inset-0 flex items-center justify-center rounded-2xl border border-transparent bg-black shadow-sm transition-all duration-200 group-hover:border-[#987B40] group-hover:shadow-[0_0_22px_rgba(152,123,64,0.38)]"
                                >
                                    <span
                                        aria-hidden="true"
                                        className="font-serif text-3xl font-bold text-[#987B40] sm:text-4xl"
                                    >
                                        §
                                    </span>
                                </div>

                                {/* Card Front (revealed) */}
                                <div
                                    style={{
                                        backfaceVisibility: 'hidden',
                                        transform: 'rotateY(180deg)',
                                    }}
                                    className={`absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-2xl border transition-colors sm:gap-2.5 ${
                                        card.isMatched
                                            ? 'border-[#987B40] bg-[#987B40]/10'
                                            : 'border-[#987B40]/60 bg-white shadow-md'
                                    }`}
                                >
                                    <EvidenceIcon type={card.key} matched={card.isMatched} />
                                    <span
                                        className={`text-[10px] font-semibold tracking-[0.14em] uppercase sm:text-xs ${
                                            card.isMatched ? 'text-[#987B40]' : 'text-neutral-500'
                                        }`}
                                    >
                                        {card.label}
                                    </span>
                                </div>
                            </div>
                        </button>
                    );
                })}
            </div>

            {/* Footer status / replay */}
            <div className="flex min-h-[42px] w-full items-center justify-center text-sm">
                {isComplete ? (
                    <div className="flex w-full items-center justify-between">
                        <span className="font-serif text-base font-semibold text-[#987B40]">
                            Case Closed — {moves} moves
                        </span>
                        <button
                            type="button"
                            onClick={handleReset}
                            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-black bg-black px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#987B40] hover:bg-[#987B40] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#987B40]"
                        >
                            <RotateCcw size={14} aria-hidden="true" />
                            Play Again
                        </button>
                    </div>
                ) : moves === 0 ? (
                    <div className="flex items-center gap-2.5 text-[#987B40]">
                        <Hand size={22} strokeWidth={1.6} aria-hidden="true" />
                        <span className="text-base font-semibold">Tap any card to begin.</span>
                    </div>
                ) : (
                    <div className="flex w-full items-center justify-between">
                        <span className="text-neutral-500">
                            {matchedPairs} of {EVIDENCE_TYPES.length} pairs found
                        </span>
                        <button
                            type="button"
                            onClick={handleReset}
                            className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-neutral-400 transition-colors hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#987B40]"
                        >
                            <RotateCcw size={13} aria-hidden="true" />
                            Reset
                        </button>
                    </div>
                )}
            </div>

            {/* Screen reader status updates */}
            <span className="sr-only" aria-live="polite">
                {announcement}
            </span>
        </div>
    );
}
