export default function Testimonial() {
    return (
        <section id="testimonial" className="py-20 bg-white/60 backdrop-blur-sm">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                        Words from the Heart
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Hear what those closest to Lauren and Chris have to say about their love story.
                    </p>
                </div>

                <div className="max-w-4xl mx-auto">
                    {/* Main Testimonial */}
                    <div className="bg-linear-to-br from-rose-50 to-pink-50 rounded-2xl p-8 md:p-12 shadow-lg mb-12">
                        <div className="text-center mb-8">
                            <div className="w-24 h-24 mx-auto mb-4 bg-linear-to-br from-rose-200 to-pink-300 rounded-full flex items-center justify-center">
                                <span className="text-3xl">👩‍👧‍👦</span>
                            </div>
                            <h3 className="text-2xl font-bold text-gray-800">Margaret Thompson</h3>
                            <p className="text-gray-600 font-medium">Lauren's Mother</p>
                        </div>

                        <div className="relative">
                            <div className="text-6xl text-rose-300 font-serif absolute -top-4 -left-4">"</div>
                            <blockquote className="text-lg md:text-xl text-gray-700 leading-relaxed italic text-center relative z-10 px-8">
                                From the moment Lauren first mentioned Chris, I could see the sparkle in her eyes that I'd never
                                seen before. Watching their love grow over these past few years has been one of my greatest joys
                                as a mother. Chris doesn't just love Lauren - he cherishes her, supports her dreams, and makes her
                                laugh until her sides hurt. Together, they've created something beautiful: a partnership built on
                                mutual respect, shared adventures, and endless inside jokes. I couldn't have asked for a better
                                match for my daughter, and I couldn't be more excited to officially welcome Chris into our family.
                            </blockquote>
                            <div className="text-6xl text-rose-300 font-serif absolute -bottom-8 -right-4">"</div>
                        </div>
                    </div>

                    {/* Additional Mini Testimonials */}
                    <div className="grid md:grid-cols-2 gap-8">
                        {/* Best Friend Testimonial */}
                        <div className="bg-linear-to-br from-pink-50 to-rose-50 rounded-xl p-6 shadow-md">
                            <div className="flex items-center mb-4">
                                <div className="w-12 h-12 bg-linear-to-br from-pink-200 to-rose-300 rounded-full flex items-center justify-center mr-4">
                                    <span className="text-xl">👭</span>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-800">Sarah Chen</h4>
                                    <p className="text-sm text-gray-600">Lauren's Best Friend</p>
                                </div>
                            </div>
                            <blockquote className="text-gray-700 italic">
                                "I've known Lauren since college, and I've never seen her as happy as she is with Chris.
                                They're that couple that actually makes you believe in true love. Chris brings out the
                                best in Lauren, and vice versa. They're going to have the most amazing life together!"
                            </blockquote>
                        </div>

                        {/* Brother Testimonial */}
                        <div className="bg-linear-to-br from-blue-50 to-indigo-50 rounded-xl p-6 shadow-md">
                            <div className="flex items-center mb-4">
                                <div className="w-12 h-12 bg-linear-to-br from-blue-200 to-indigo-300 rounded-full flex items-center justify-center mr-4">
                                    <span className="text-xl">👬</span>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-800">Mike Rodriguez</h4>
                                    <p className="text-sm text-gray-600">Chris's Brother</p>
                                </div>
                            </div>
                            <blockquote className="text-gray-700 italic">
                                "As Chris's older brother, I was pretty protective when he first started dating Lauren.
                                But from day one, I could see how much they cared for each other. Lauren fits perfectly
                                into our crazy family, and Chris has never been happier. They're perfect together!"
                            </blockquote>
                        </div>
                    </div>

                    {/* Family Blessing */}
                    <div className="mt-12 text-center bg-linear-to-r from-rose-100 to-pink-100/70 rounded-xl p-8 backdrop-blur-sm">
                        <h3 className="text-2xl font-bold text-gray-800 mb-4">A Blessing from Both Families</h3>
                        <p className="text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto">
                            The Thompson and Rodriguez families are overjoyed to celebrate the union of Lauren and Chris.
                            We've watched their love story unfold, and we couldn't be more excited to see what the future
                            holds for these two amazing souls. Your presence at their wedding would mean the world to all of us.
                        </p>

                        <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm text-gray-600">
                            <span className="bg-white/60 rounded-full px-4 py-2 backdrop-blur-sm">💕 With Love</span>
                            <span className="bg-white/60 rounded-full px-4 py-2 backdrop-blur-sm">👨‍👩‍👧‍👦 The Thompson Family</span>
                            <span className="bg-white/60 rounded-full px-4 py-2 backdrop-blur-sm">👨‍👩‍👧‍👦 The Rodriguez Family</span>
                        </div>
                    </div>

                    {/* Wedding Party Note */}
                    <div className="mt-12 grid md:grid-cols-2 gap-8">
                        <div className="text-center">
                            <h4 className="text-xl font-bold text-gray-800 mb-4">Wedding Party</h4>
                            <p className="text-gray-700">
                                Lauren and Chris are surrounded by an incredible group of friends and family who will stand
                                with them on their special day. From childhood friends to college roommates, each member of
                                their wedding party has played a special role in their love story.
                            </p>
                        </div>

                        <div className="text-center">
                            <h4 className="text-xl font-bold text-gray-800 mb-4">Special Thanks</h4>
                            <p className="text-gray-700">
                                We want to extend our heartfelt gratitude to everyone who has supported Lauren and Chris
                                throughout their relationship. Your love, encouragement, and friendship have meant the world
                                to them as they've grown together.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}