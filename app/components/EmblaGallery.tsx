"use client";

import React, { useCallback, useEffect, useRef, useState } from 'react';
import useEmblaCarousel, { UseEmblaCarouselType } from 'embla-carousel-react';
import { EmblaOptionsType, EmblaCarouselType } from 'embla-carousel';

type Props = {
    slides: string[];
    options?: EmblaOptionsType;
};

export default function EmblaGallery({ slides, options }: Props) {
    // useEmblaCarousel returns a tuple [viewportRef, emblaApi]
    // Provide sensible defaults and allow `options` prop to override.
    const defaultOptions: EmblaOptionsType = {
        loop: true,
        align: 'center',
        dragFree: true,
        skipSnaps: false,
        // variableWidth will be achieved by giving slides a vw width
    };
    const mergedOptions = { ...defaultOptions, ...(options || {}) } as EmblaOptionsType;
    const [emblaRef, emblaApi] = useEmblaCarousel(mergedOptions) as unknown as UseEmblaCarouselType;
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);
    const parallaxRefs = useRef<Array<HTMLDivElement | null>>([]);
    const autoPlayTimer = useRef<number | null>(null);

    // Embla calls event handlers without passing the api as an argument.
    // Use the emblaApi from closure and include it in the deps so the
    // callback updates when the api becomes available.
    const onSelect = useCallback(() => {
        if (!emblaApi) return;
        setSelectedIndex(emblaApi.selectedScrollSnap());
    }, [emblaApi]);

    const updateParallax = useCallback(() => {
        if (!emblaApi) return;
        const snaps = emblaApi.scrollSnapList();
        const progress = emblaApi.scrollProgress();
        parallaxRefs.current.forEach((el, index) => {
            if (!el) return;
            // compute distance from current scroll position to the slide's snap point
            const snapPoint = snaps[index] ?? 0;
            const slideProgress = progress - snapPoint; // negative = left, positive = right
            // translate percentage - tweak multiplier for desired effect
            const translate = slideProgress * 20; // 20% parallax
            el.style.transform = `translateX(${translate}%)`;
            // opacity: selected (closest to 0 distance) is 1, others 0.6
            const distance = Math.abs(slideProgress);
            const opacity = distance < 0.05 ? 1 : 0.6; // small threshold for exact center
            (el.parentElement as HTMLElement | null)?.style.setProperty('opacity', `${opacity}`);
        });
    }, [emblaApi]);

    useEffect(() => {
        if (!emblaApi) return;
        setScrollSnaps(emblaApi.scrollSnapList());
        emblaApi.on('select', onSelect);
        emblaApi.on('reInit', onSelect);
        onSelect();
        // update parallax on scroll and when engine updates
        emblaApi.on('scroll', updateParallax);
        emblaApi.on('reInit', updateParallax);
        updateParallax();
        return () => {
            if (!emblaApi) return;
            emblaApi.off('select', onSelect);
            emblaApi.off('reInit', onSelect);
            emblaApi.off('scroll', updateParallax);
            emblaApi.off('reInit', updateParallax);
        };
    }, [emblaApi, onSelect]);

    const scrollTo = useCallback((index: number) => emblaApi && emblaApi.scrollTo(index), [emblaApi]);

    // Autoplay: advance every 3 seconds. Pause when user interacts.
    useEffect(() => {
        if (!emblaApi) return;
        // clear any existing
        if (autoPlayTimer.current) {
            window.clearInterval(autoPlayTimer.current);
            autoPlayTimer.current = null;
        }
        autoPlayTimer.current = window.setInterval(() => {
            if (!emblaApi) return;
            // prefer API scrollNext which respects loop
            emblaApi.scrollNext();
        }, 3000) as unknown as number;

        const stop = () => {
            if (autoPlayTimer.current) {
                window.clearInterval(autoPlayTimer.current);
                autoPlayTimer.current = null;
            }
        };

        // Pause autoplay on pointer enter and resume on leave
        const el = emblaRef && (emblaRef as unknown as React.RefObject<HTMLElement>)?.current;
        if (el) {
            el.addEventListener('pointerenter', stop);
            el.addEventListener('pointerleave', () => {
                if (!autoPlayTimer.current) {
                    autoPlayTimer.current = window.setInterval(() => emblaApi.scrollNext(), 3000) as unknown as number;
                }
            });
        }

        return () => {
            stop();
            if (el) {
                el.removeEventListener('pointerenter', stop);
                // not removing pointerleave handler as it's recreated each mount
            }
        };
    }, [emblaApi, emblaRef]);

    return (
        <section className="embla w-screen relative">
            {/* Dot navigation - top center */}
            <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-30">
                <div className="embla__dots flex gap-3">
                    {scrollSnaps.map((_, idx) => (
                        <button
                            key={idx}
                            onClick={() => scrollTo(idx)}
                            aria-label={`Go to slide ${idx + 1}`}
                            className={`w-3 h-3 rounded-full transition-all duration-200 ${idx === selectedIndex ? 'bg-white/100 scale-110' : 'bg-white/60 hover:bg-white/90'}`}
                        />
                    ))}
                </div>
            </div>

            <div className="embla__viewport overflow-hidden" ref={emblaRef}>
                <div className="embla__container flex items-center touch-pan-y">
                    {slides.map((src, index) => (
                        <div
                            className="embla__slide flex-0 px-4"
                            key={index}
                            style={{ flex: '0 0 70vw', maxWidth: '70vw' }}
                        >
                            <div
                                className="embla__slide__inner rounded-lg overflow-hidden shadow-lg relative transition-opacity duration-300"
                                style={{ height: 'auto' }}
                            >
                                <div
                                    ref={el => { parallaxRefs.current[index] = el; }}
                                    className="embla__parallax will-change-transform"
                                    style={{ transform: 'translateX(0%)' }}
                                >
                                    <img src={src} alt={`slide-${index}`} className="w-full h-auto object-cover block" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Prev/Next buttons - bottom center */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-30 flex gap-4">
                <button
                    onClick={() => emblaApi && emblaApi.scrollPrev()}
                    className="bg-white/80 hover:bg-white/100 active:scale-95 transition p-3 rounded-full shadow-md"
                    aria-label="Previous slide"
                >
                    ‹
                </button>
                <button
                    onClick={() => emblaApi && emblaApi.scrollNext()}
                    className="bg-white/80 hover:bg-white/100 active:scale-95 transition p-3 rounded-full shadow-md"
                    aria-label="Next slide"
                >
                    ›
                </button>
            </div>
        </section>
    );
}

