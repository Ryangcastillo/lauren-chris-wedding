"use client";

import EmblaGallery from './EmblaGallery';

export default function PhotoGallery() {
    const images = [
        'https://i.postimg.cc/4ynzMpZf/IMG-1548.avif',
        'https://i.postimg.cc/RZwwjSrP/IMG-1549.avif',
        'https://i.postimg.cc/4xpprfCj/pic1.avif',
        'https://i.postimg.cc/8zLLqp8K/pic2.avif',
        'https://i.postimg.cc/kgWWkJrv/pic3.avif'
    ];

    return (
        <section className="elegant-spacing bg-gray-50/60 backdrop-blur-sm">
            <div className="container mx-auto px-4">
                <div className="text-center mb-20">
                    <p className="font-sans-light text-sm tracking-widest uppercase text-gray-500 mb-8">
                        Gallery
                    </p>

                    <h2 className="font-script text-4xl md:text-5xl text-gray-800 mb-8">
                        Our Journey
                    </h2>

                    <div className="elegant-divider"></div>
                </div>

                <div className="max-w-4xl mx-auto">
                    <EmblaGallery slides={images} options={{ loop: false, align: 'center' }} />
                </div>
            </div>
        </section>
    );
}