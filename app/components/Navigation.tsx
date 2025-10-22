'use client';

import { useState, useEffect } from 'react';

export default function Navigation() {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (sectionId: string) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/98 backdrop-blur-sm border-b border-gray-100' : 'bg-transparent'
            }`}>
            <div className="container mx-auto px-4 py-4">
                <div className="flex justify-between items-center">
                    <div className="font-script text-2xl text-gray-800">
                        Marlon & Tin
                    </div>                    <div className="hidden md:flex space-x-8">
                        {[
                            { label: 'Home', id: 'home' },
                            { label: 'Our Story', id: 'story' },
                            { label: 'Details', id: 'details' },
                            { label: 'RSVP', id: 'rsvp' }
                        ].map((item) => (
                            <button
                                key={item.id}
                                onClick={() => scrollToSection(item.id)}
                                className="font-sans-light text-sm tracking-wider uppercase text-gray-600 hover:text-gray-900 transition-colors duration-300"
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2"
                        onClick={() => {
                            const mobileMenu = document.getElementById('mobile-menu');
                            mobileMenu?.classList.toggle('hidden');
                        }}
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                </div>

                {/* Mobile Menu */}
                <div id="mobile-menu" className="hidden md:hidden mt-4 pb-4">
                    <div className="flex flex-col space-y-4">
                        {[
                            { label: 'Home', id: 'home' },
                            { label: 'Our Story', id: 'story' },
                            { label: 'Event Details', id: 'details' },
                            { label: 'Testimonial', id: 'testimonial' },
                            { label: 'RSVP', id: 'rsvp' }
                        ].map((item) => (
                            <button
                                key={item.id}
                                onClick={() => {
                                    scrollToSection(item.id);
                                    document.getElementById('mobile-menu')?.classList.add('hidden');
                                }}
                                className="text-left text-gray-700 hover:text-rose-600 transition-colors duration-200 font-medium"
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </nav>
    );
}