export default function EventDetails() {
    return (
        <section id="details" className="elegant-spacing bg-white/60 backdrop-blur-sm">
            <div className="container mx-auto px-4">
                <div className="text-center mb-20">
                    <p className="font-sans-light text-sm tracking-widest uppercase text-gray-500 mb-8">
                        Schedule
                    </p>

                    <h2 className="font-script text-5xl md:text-6xl text-gray-800 mb-8">
                        Marlon <span className="text-gray-700">&</span> Tin
                    </h2>

                    <h3 className="font-serif text-2xl md:text-3xl text-gray-700 mb-12">
                        27.12.2025
                    </h3>

                    <div className="elegant-divider"></div>
                </div>                <div className="max-w-4xl mx-auto px-6 text-center">
                    {/* Ceremony Details */}
                    <div className="mb-16">
                        <h3 className="text-2xl font-serif text-gray-800 mb-6">Ceremony</h3>
                        <div className="space-y-3 font-serif text-gray-600">
                            <p>St. Mary's Church</p>
                            <p>123 Wedding Avenue, Hometown</p>
                            <p className="font-light">December 27, 2025 • 9:30 AM</p>
                        </div>
                    </div>

                    <div className="elegant-divider"></div>

                    {/* Reception Details */}
                    <div className="mb-16">
                        <h3 className="text-2xl font-serif text-gray-800 mb-6">Reception</h3>
                        <div className="space-y-3 font-serif text-gray-600">
                            <p>Grand Ballroom</p>
                            <p>456 Celebration Drive, Hometown</p>
                            <p className="font-light">Immediately following • 6:00 PM</p>
                        </div>
                    </div>

                    <div className="elegant-divider"></div>

                    {/* Additional Information */}
                    <div className="max-w-2xl mx-auto">
                        <div className="grid md:grid-cols-2 gap-8 font-serif text-gray-600">
                            <div>
                                <p className="font-medium mb-2">Dress Code</p>
                                <p className="font-light">Cocktail Attire</p>
                            </div>
                            <div>
                                <p className="font-medium mb-2">Gifts</p>
                                <p className="font-light">Your presence is our present</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}