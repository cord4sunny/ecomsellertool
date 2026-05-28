"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import SectionBadge from "@/components/SectionBadge";

const easeOut = [0.22, 1, 0.36, 1] as const;
const inView = { once: true, amount: 0.15 } as const;

const headerStagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const fadeUp = {
    hidden: { opacity: 0, y: 22 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } },
};

const cardsStagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08, delayChildren: 0.12 } },
};

const cardReveal = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: easeOut } },
};

type VideoStory = {
    name: string;
    company: string;
    quote: string;
    thumbImage: string;
    avatarImage: string;
    videoId: string;
};

const videoStories: VideoStory[] = [
    {
        name: "Eric Fragola",
        company: "LabnoStories",
        quote: "The team understood our SP-API problem on day one and shipped faster than any vendor we'd hired before.",
        thumbImage: "/assets/client/v1.png",
        avatarImage: "/assets/client/eric.png",
        videoId: "TJEbQtAfFn4",
    },
    {
        name: "Avery",
        company: "Restricted Inventory",
        quote: "They replaced three different SaaS tools with one custom platform that actually fits how we operate.",
        thumbImage: "/assets/client/v2.png",
        avatarImage: "/assets/client/avery.png",
        videoId: "iQd1IZ3f4EA",
    },
    {
        name: "Chris Guthrie",
        company: "Custom Seller Tool",
        quote: "Serious SP-API chops, clean code, and a team that ships on deadline. Rare combination.",
        thumbImage: "/assets/client/v3.png",
        avatarImage: "/assets/client/chris.png",
        videoId: "55wlmJDiv6o",
    },
    {
        name: "Cat Daniel's",
        company: "Cat Daniel's Good Deals",
        quote: "Professional, communicative, and the tool they built is still the backbone of our ops.",
        thumbImage: "/assets/client/v4.png",
        avatarImage: "/assets/client/cat.png",
        videoId: "CBClJQl0vhU",
    },
];

type TextStory = {
    name: string;
    role: string;
    quote: string;
    avatarImage: string;
};

const textStories: TextStory[] = [
    {
        name: "Rupesh Sanghavi",
        role: "Founder · Ergode & VirVentures",
        quote: "EcomSellerTool rebuilt our entire ops stack on React + Python with direct SP-API and Advertising API integration. We killed five subscriptions, cut report prep from 2 days to 10 minutes, and the dashboards look better than anything we were paying for.",
        avatarImage: "/assets/client/rupesh.png",
    },
    {
        name: "Jim Akers",
        role: "Online Direct",
        quote: "Great job! We were very pleased with EcomSellerTool's work and would highly recommend them for detail-oriented projects. Always available, always on follow-through. Will definitely rehire.",
        avatarImage: "/assets/client/jim.png",
    },
    {
        name: "Michael",
        role: "Desunia",
        quote: "Solid communicator and extremely knowledgeable team. They walked me through every piece of Amazon's SP system with patience. Anyone who appreciates honesty and clear communication should hire them.",
        avatarImage: "/assets/client/michael.png",
    },
    {
        name: "Quincy Lin",
        role: "qikfinds",
        quote: "Perfect experience! Love working with EcomSellerTool and his team.",
        avatarImage: "/assets/client/quincy.png",
    },
];

function VideoModal({
    story,
    onClose,
    reduceMotion,
}: {
    story: VideoStory | null;
    onClose: () => void;
    reduceMotion: boolean;
}) {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        if (!story) return;

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") onClose();
        };

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", onKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", onKeyDown);
        };
    }, [story, onClose]);

    if (!mounted) return null;

    const backdropTransition = reduceMotion
        ? { duration: 0.15 }
        : { duration: 0.25, ease: easeOut };
    const panelTransition = reduceMotion
        ? { duration: 0.15 }
        : { type: "spring" as const, stiffness: 320, damping: 28 };

    return createPortal(
        <AnimatePresence>
            {story ? (
                <div className="fixed inset-0 z-100 flex items-center justify-center p-4 sm:p-6">
                    <motion.button
                        type="button"
                        aria-label="Close video"
                        className="absolute inset-0 bg-[#020617]/75 backdrop-blur-[6px]"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={backdropTransition}
                        onClick={onClose}
                    />

                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="video-modal-title"
                        className="relative z-10 w-full max-w-[920px] overflow-hidden rounded-2xl bg-white shadow-[0_24px_80px_rgba(2,6,23,0.45)]"
                        initial={
                            reduceMotion
                                ? { opacity: 0 }
                                : { opacity: 0, y: 28, scale: 0.96 }
                        }
                        animate={
                            reduceMotion
                                ? { opacity: 1 }
                                : { opacity: 1, y: 0, scale: 1 }
                        }
                        exit={
                            reduceMotion
                                ? { opacity: 0 }
                                : { opacity: 0, y: 20, scale: 0.98 }
                        }
                        transition={panelTransition}
                    >
                        <div className="flex items-center justify-between gap-4 border-b border-slate-100 px-4 py-3 sm:px-5 sm:py-4">
                            <div className="flex min-w-0 items-center gap-3">
                                <ProfileAvatar
                                    src={story.avatarImage}
                                    alt={story.name}
                                    size="sm"
                                />
                                <div className="min-w-0">
                                    <p
                                        id="video-modal-title"
                                        className="truncate text-[15px] font-bold text-slate-900"
                                    >
                                        {story.name}
                                    </p>
                                    <p className="truncate text-[12px] text-slate-500">
                                        {story.company}
                                    </p>
                                </div>
                            </div>
                            <button
                                type="button"
                                onClick={onClose}
                                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
                                aria-label="Close"
                            >
                                <svg
                                    width="18"
                                    height="18"
                                    viewBox="0 0 18 18"
                                    fill="none"
                                    aria-hidden="true"
                                >
                                    <path
                                        d="M4.5 4.5L13.5 13.5M13.5 4.5L4.5 13.5"
                                        stroke="currentColor"
                                        strokeWidth="1.75"
                                        strokeLinecap="round"
                                    />
                                </svg>
                            </button>
                        </div>

                        <div className="relative aspect-video bg-slate-950">
                            <iframe
                                key={story.videoId}
                                src={`https://www.youtube.com/embed/${story.videoId}?autoplay=1&rel=0&modestbranding=1`}
                                title={`${story.name} client story`}
                                className="absolute inset-0 h-full w-full"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                            />
                        </div>

                        <div className="px-4 py-3 sm:px-5 sm:py-4">
                            <p className="text-[13px] leading-relaxed text-slate-600 italic sm:text-[14px]">
                                &ldquo;{story.quote}&rdquo;
                            </p>
                        </div>
                    </motion.div>
                </div>
            ) : null}
        </AnimatePresence>,
        document.body,
    );
}

function PlayButton({ reduceMotion = false }: { reduceMotion?: boolean }) {
    return (
        <div
            className="relative flex h-18 w-18 items-center justify-center"
            aria-hidden="true"
        >
            {reduceMotion ? (
                <>
                    <span className="absolute h-14 w-14 rounded-full border-2 border-white/50" />
                    <span className="absolute h-17 w-17 rounded-full border-2 border-white/30" />
                </>
            ) : (
                <>
                    <span className="animate-play-ring pointer-events-none absolute h-12 w-12 rounded-full border-2 border-white/55" />
                    <span className="animate-play-ring-offset pointer-events-none absolute h-12 w-12 rounded-full border-2 border-white/40" />
                </>
            )}
            <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-[0_4px_18px_rgba(15,23,42,0.22)] transition-transform duration-300 group-hover:scale-110">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2.5 1.5L10 6L2.5 10.5V1.5Z" fill="#1727A2" />
                </svg>
            </div>
        </div>
    );
}

function QuoteIcon() {
    return (
        <svg
            width="26"
            height="26"
            viewBox="0 0 26 26"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M7.7675 6.5C5.27583 6.5 3.25 8.52583 3.25 11.0175C3.25 13.5092 5.27583 15.535 7.7675 15.535H8.66667V16.25C8.66667 18.3517 6.96583 20.0417 4.875 20.0417V22.75C8.46083 22.75 11.375 19.8358 11.375 16.25V11.0175C11.375 8.52583 10.2592 6.5 7.7675 6.5ZM18.6008 6.5C16.1092 6.5 14.0833 8.52583 14.0833 11.0175C14.0833 13.5092 16.1092 15.535 18.6008 15.535H19.5V16.25C19.5 18.3517 17.7992 20.0417 15.7083 20.0417V22.75C19.2942 22.75 22.2083 19.8358 22.2083 16.25V11.0175C22.2083 8.52583 21.0925 6.5 18.6008 6.5Z"
                fill="#2563EB"
            />
        </svg>
    );
}

function QuoteIconHover() {
    return (
        <svg
            width="26"
            height="26"
            viewBox="0 0 26 26"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M7.7675 6.5C5.27583 6.5 3.25 8.52583 3.25 11.0175C3.25 13.5092 5.27583 15.535 7.7675 15.535H8.66667V16.25C8.66667 18.3517 6.96583 20.0417 4.875 20.0417V22.75C8.46083 22.75 11.375 19.8358 11.375 16.25V11.0175C11.375 8.52583 10.2592 6.5 7.7675 6.5ZM18.6008 6.5C16.1092 6.5 14.0833 8.52583 14.0833 11.0175C14.0833 13.5092 16.1092 15.535 18.6008 15.535H19.5V16.25C19.5 18.3517 17.7992 20.0417 15.7083 20.0417V22.75C19.2942 22.75 22.2083 19.8358 22.2083 16.25V11.0175C22.2083 8.52583 21.0925 6.5 18.6008 6.5Z"
                fill="#8B5CF6"
            />
        </svg>
    );
}

function ProfileAvatar({
    src,
    alt,
    size = "md",
}: {
    src: string;
    alt: string;
    size?: "sm" | "md";
}) {
    const dimension = size === "md" ? 40 : 36;

    return (
        <Image
            src={src}
            alt={alt}
            width={dimension}
            height={dimension}
            className={`${size === "md" ? "h-15 w-15" : "h-12 w-12"} shrink-0 object-contain`}
        />
    );
}

function VideoStoryCard({
    story,
    reduceMotion,
    onPlay,
}: {
    story: VideoStory;
    reduceMotion: boolean;
    onPlay: () => void;
}) {
    return (
        <motion.article
            variants={cardReveal}
            whileHover={
                reduceMotion
                    ? undefined
                    : {
                          y: -5,
                          transition: {
                              type: "spring",
                              stiffness: 320,
                              damping: 24,
                          },
                      }
            }
            className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_4px_24px_rgba(15,23,42,0.07)] transition-shadow duration-300 hover:shadow-[0_14px_36px_rgba(15,23,42,0.12)]"
        >
            <div className="relative aspect-4/3 shrink-0 overflow-hidden">
                <Image
                    src={story.thumbImage}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute top-3.5 left-3.5 z-10 rounded-full bg-[#1e293b] px-2.5 py-1 text-[9px] font-bold tracking-[0.14em] text-white uppercase">
                    Video
                </span>
                <div className="absolute inset-0 z-1 bg-black/5 transition-colors duration-300 group-hover:bg-black/10" />
                <div className="absolute inset-x-0 bottom-0 z-2 h-10 bg-linear-to-t from-black/15 to-transparent" />
                <button
                    type="button"
                    onClick={onPlay}
                    aria-label={`Play ${story.name}'s video testimonial`}
                    className="absolute inset-0 z-10 flex cursor-pointer items-center justify-center border-0 bg-transparent p-0"
                >
                    <PlayButton reduceMotion={reduceMotion} />
                </button>
            </div>

            <div className="flex flex-1 flex-col px-5 pt-5 pb-4">
                <p className="text-[13px] leading-[1.65] text-[#334155] italic transition-colors duration-300 group-hover:text-slate-800">
                    &ldquo;{story.quote}&rdquo;
                </p>
            </div>

            <div className="mt-auto">
                <div className="mx-5 border-t border-slate-100" />
                <div className="flex items-center gap-3 px-5 py-4">
                    <ProfileAvatar
                        src={story.avatarImage}
                        alt={story.name}
                        size="sm"
                    />
                    <div className="min-w-0">
                        <p className="text-[13px] font-bold text-slate-900">
                            {story.name}
                        </p>
                        <p className="text-[11px] leading-snug text-slate-400">
                            {story.company}
                        </p>
                    </div>
                </div>
            </div>
        </motion.article>
    );
}

function TextStoryCard({
    story,
    reduceMotion,
}: {
    story: TextStory;
    reduceMotion: boolean;
}) {
    return (
        <motion.article
            variants={cardReveal}
            whileHover={
                reduceMotion
                    ? undefined
                    : {
                          y: -6,
                          transition: {
                              type: "spring",
                              stiffness: 320,
                              damping: 24,
                          },
                      }
            }
            className="group relative flex h-full cursor-pointer flex-col rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_16px_rgba(15,23,42,0.06)] transition-[box-shadow,border-color,background-color] duration-300 hover:border-primary/20 hover:bg-[#FAFBFF] hover:shadow-[0_16px_40px_rgba(23,39,162,0.12)] sm:p-6"
        >
            <div className="relative mb-4 h-[26px] w-[26px] shrink-0">
                <div className="transition-opacity duration-300 group-hover:opacity-0">
                    <QuoteIcon />
                </div>
                <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <QuoteIconHover />
                </div>
            </div>
            <p className="flex-1 text-[14px] leading-[1.65] text-slate-600 transition-colors duration-300 group-hover:text-slate-700 sm:text-[15px]">
                {story.quote}
            </p>
            <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
                <ProfileAvatar src={story.avatarImage} alt={story.name} size="md" />
                <div className="min-w-0">
                    <p className="text-[14px] font-bold text-slate-900">
                        {story.name}
                    </p>
                    <p className="text-[12px] leading-snug text-slate-500">
                        {story.role}
                    </p>
                </div>
            </div>
        </motion.article>
    );
}

export default function ClientStoriesSection() {
    const reduceMotion = useReducedMotion();
    const motionState = reduceMotion ? "show" : "hidden";
    const [activeVideo, setActiveVideo] = useState<VideoStory | null>(null);

    const closeVideo = useCallback(() => setActiveVideo(null), []);

    return (
        <section
            id="client-stories"
            className="bg-linear-to-b from-white to-[#F3F4FF] py-16 lg:py-20"
        >
            <div className="mx-auto max-w-[1200px] px-6 sm:px-8 lg:px-10">
                <motion.div
                    className="mx-auto mb-10 max-w-[760px] text-center lg:mb-12"
                    variants={headerStagger}
                    initial={motionState}
                    whileInView="show"
                    viewport={inView}
                >
                    <SectionBadge variants={fadeUp} className="mb-5">
                        Client Stories
                    </SectionBadge>
                    <motion.h2
                        variants={fadeUp}
                        className="font-serif text-[32px] leading-[1.15] font-bold text-slate-900 sm:text-[40px] lg:text-[44px]"
                    >
                        What US Amazon sellers &amp; agencies are saying.
                    </motion.h2>
                    <motion.p
                        variants={fadeUp}
                        className="mx-auto mt-4 max-w-[640px] text-[15px] leading-relaxed text-slate-500 sm:text-[16px]"
                    >
                        On-camera stories from the sellers, agencies and
                        tool-builders we&apos;ve partnered with — plus a few
                        kind words from the inbox.
                    </motion.p>
                </motion.div>

                <motion.div
                    className="mb-5 grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4"
                    variants={cardsStagger}
                    initial={motionState}
                    whileInView="show"
                    viewport={inView}
                >
                    {videoStories.map((story) => (
                        <VideoStoryCard
                            key={`video-${story.name}`}
                            story={story}
                            reduceMotion={Boolean(reduceMotion)}
                            onPlay={() => setActiveVideo(story)}
                        />
                    ))}
                </motion.div>

                <motion.div
                    className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4"
                    variants={cardsStagger}
                    initial={motionState}
                    whileInView="show"
                    viewport={inView}
                >
                    {textStories.map((story) => (
                        <TextStoryCard
                            key={`text-${story.name}`}
                            story={story}
                            reduceMotion={Boolean(reduceMotion)}
                        />
                    ))}
                </motion.div>
            </div>

            <VideoModal
                story={activeVideo}
                onClose={closeVideo}
                reduceMotion={Boolean(reduceMotion)}
            />
        </section>
    );
}
