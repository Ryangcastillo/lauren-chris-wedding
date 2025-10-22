"use client";

import React, { useEffect, useRef, useState } from "react";

type Props = {
    src?: string;
};

export default function BackgroundMusic({ src = "/you-first-believed.mp3" }: Props) {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(true); // start muted to allow autoplay in browsers that permit muted autoplay
    const [autoplayBlocked, setAutoplayBlocked] = useState(false);

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        // Start muted to increase chance browsers allow autoplay
        audio.muted = true;

        const tryPlay = async () => {
            try {
                await audio.play();
                setIsPlaying(true);
                setAutoplayBlocked(false);

                // If autoplay succeeded while muted, attempt to unmute.
                // Some browsers allow unmuted autoplay; this will succeed only if permitted.
                try {
                    audio.muted = false;
                    setIsMuted(false);
                } catch (e) {
                    // If unmuting isn't allowed programmatically, keep it muted.
                    audio.muted = true;
                    setIsMuted(true);
                }
            } catch (err) {
                setAutoplayBlocked(true);
                setIsPlaying(false);
            }
        };

        tryPlay();
    }, []);

    const togglePlay = async () => {
        const audio = audioRef.current;
        if (!audio) return;

        if (isPlaying) {
            audio.pause();
            setIsPlaying(false);
            return;
        }

        try {
            await audio.play();
            setIsPlaying(true);
            setAutoplayBlocked(false);
        } catch (err) {
            setAutoplayBlocked(true);
        }
    };

    const toggleMute = () => {
        const audio = audioRef.current;
        if (!audio) return;

        const newMuted = !isMuted;
        audio.muted = newMuted;
        setIsMuted(newMuted);

        // If user unmutes and audio isn't playing, try to play (user gesture should allow it)
        if (!newMuted && !isPlaying) {
            audio
                .play()
                .then(() => {
                    setIsPlaying(true);
                    setAutoplayBlocked(false);
                })
                .catch(() => setAutoplayBlocked(true));
        }
    };

    return (
        <div className="fixed bottom-6 right-6 z-50">
            <audio ref={audioRef} src={src} loop preload="auto" autoPlay crossOrigin="anonymous" />

            <div className="flex items-center gap-2">
                <button
                    onClick={togglePlay}
                    aria-pressed={isPlaying}
                    className="flex items-center gap-2 bg-white/90 hover:bg-white rounded-full px-4 py-2 shadow-md border border-gray-100 transition-colors"
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        {isPlaying ? (
                            <path d="M6 5h4v14H6zM14 5h4v14h-4z" fill="#111827" />
                        ) : (
                            <path d="M5 3v18l15-9L5 3z" fill="#111827" />
                        )}
                    </svg>
                    <span className="text-sm font-sans-light">{isPlaying ? "Pause" : "Play"}</span>
                </button>

                <button
                    onClick={toggleMute}
                    className="flex items-center gap-2 bg-white/90 hover:bg-white rounded-full px-4 py-2 shadow-md border border-gray-100 transition-colors"
                >
                    {isMuted ? "Unmute" : "Mute"}
                </button>
            </div>

            {autoplayBlocked && (
                <div className="mt-2 text-xs text-gray-600 bg-white/90 rounded-md p-2 shadow-sm text-center">
                    Autoplay blocked — tap Play to start the music
                </div>
            )}
        </div>
    );
}
