'use client';

export default function HeroSection() {
    const scrollToRSVP = () => {
        const element = document.getElementById('rsvp');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section id="home" className="min-h-screen flex items-center justify-center relative hero-background pt-24">
            <div className="relative z-10 text-center max-w-4xl mx-auto px-4 hero-content">

                {/* Elegant header text */}
                <div className="mb-12">
                    <p className="font-sans-light text-sm tracking-widest uppercase text-gray-500 mb-8">
                        Together with their families
                    </p>

                    <h1 className="font-script text-6xl md:text-8xl lg:text-9xl text-gray-800 mb-8 leading-tight">
                        Marlon <span className="text-gray-700">&</span> Tin
                    </h1>

                    <p className="font-sans-light text-sm tracking-widest uppercase text-gray-500 mb-12">
                        Invite you to join them
                    </p>

                    <div className="elegant-divider"></div>
                </div>                {/* Event Date - Elegant Style */}
                <div className="mb-16">
                    <h2 className="font-serif text-3xl md:text-4xl text-gray-800 mb-4">
                        27.12.2025
                    </h2>
                </div>

                {/* Elegant Quote */}
                <div className="mb-16 max-w-2xl mx-auto">
                    <blockquote className="font-serif italic text-lg md:text-xl text-gray-600 leading-relaxed">
                        "Now at last they were beginning Chapter One of the Great Story which no one on earth has read: which goes on for ever: in which every chapter is better than the one before."
                    </blockquote>
                    <p className="font-sans-light text-sm tracking-wider uppercase text-gray-500 mt-6">
                        C.S. Lewis
                    </p>
                </div>

                {/* Call to Action - Elegant Style */}
                <div className="flex justify-center">
                    <button
                        onClick={scrollToRSVP}
                        className="btn-elegant btn-elegant-gold"
                    >
                        RSVP
                    </button>
                </div>
            </div>

            {/* Minimal Scroll Down Indicator */}
            <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2">
                <div className="w-px h-12 bg-gray-300"></div>
            </div>
        </section>
    );
}