import React from 'react';

export default function BackgroundVideo() {
    return (
        <video
            className="fixed right-0 bottom-0 min-w-full min-h-full object-cover -z-10"
            autoPlay
            muted
            loop
            playsInline
        >
            <source src="/video-bg.mp4" type="video/mp4" />
            {/* Fallback content */}
            Your browser does not support the video tag.
        </video>
    );
}
