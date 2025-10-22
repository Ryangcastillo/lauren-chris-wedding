'use client';

import { useState } from 'react';

export default function RSVPSection() {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        attending: '',
        guestCount: '1',
        dietaryRestrictions: '',
        songRequest: '',
        message: ''
    });

    const [submitted, setSubmitted] = useState(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would typically send the data to your backend or form service
        console.log('RSVP Data:', formData);
        setSubmitted(true);

        // For demo purposes, we'll just show a success message
        // In a real application, you'd integrate with a form service like Netlify Forms, Formspree, etc.
    };

    if (submitted) {
        return (
            <section id="rsvp" className="py-20 bg-linear-to-br from-rose-50 to-pink-50">
                <div className="container mx-auto px-4">
                    <div className="max-w-2xl mx-auto text-center">
                        <div className="bg-white/60 backdrop-filter backdrop-blur-sm rounded-2xl p-12 shadow-lg">
                            <div className="text-6xl mb-6">🎉</div>
                            <h2 className="text-4xl font-bold text-gray-800 mb-4">Thank You!</h2>
                            <p className="text-xl text-gray-700 mb-6">
                                Your RSVP has been received successfully. We're so excited to celebrate with you!
                            </p>
                            <p className="text-gray-600">
                                You should receive a confirmation email shortly. If you need to make any changes to your RSVP,
                                please contact us directly.
                            </p>
                            <div className="mt-8">
                                <button
                                    onClick={() => setSubmitted(false)}
                                    className="bg-rose-600 hover:bg-rose-700 text-white font-bold py-3 px-6 rounded-full transition-colors duration-200"
                                >
                                    Submit Another RSVP
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section id="rsvp" className="elegant-spacing bg-white/60 backdrop-blur-sm">
            <div className="container mx-auto px-4">
                <div className="text-center mb-20">
                    <p className="font-sans-light text-sm tracking-widest uppercase text-gray-500 mb-8">
                        RSVP
                    </p>

                    <h2 className="font-script text-5xl md:text-6xl text-gray-800 mb-8">
                        Marlon <span className="text-gray-700">&</span> Tin
                    </h2>

                    <h3 className="font-serif text-2xl md:text-3xl text-gray-700 mb-12">
                        27.12.25
                    </h3>

                    <div className="elegant-divider"></div>

                    <p className="font-sans-light text-lg text-gray-600 max-w-2xl mx-auto mt-8">
                        The favour of your response is requested by 3rd August 2026.
                    </p>
                </div>                <div className="max-w-lg mx-auto px-6">
                    <form onSubmit={handleSubmit} className="space-y-8">
                        {/* Personal Information */}
                        <div className="space-y-6">
                            <div>
                                <input
                                    type="text"
                                    id="firstName"
                                    name="firstName"
                                    required
                                    value={formData.firstName}
                                    onChange={handleInputChange}
                                    className="w-full p-4 border-b border-gray-300 bg-transparent focus:border-gray-600 focus:outline-none font-serif text-gray-700 placeholder-gray-400"
                                    placeholder="First Name"
                                />
                            </div>

                            <div>
                                <input
                                    type="text"
                                    id="lastName"
                                    name="lastName"
                                    required
                                    value={formData.lastName}
                                    onChange={handleInputChange}
                                    className="w-full p-4 border-b border-gray-300 bg-transparent focus:border-gray-600 focus:outline-none font-serif text-gray-700 placeholder-gray-400"
                                    placeholder="Last Name"
                                />
                            </div>

                            <div>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    className="w-full p-4 border-b border-gray-300 bg-transparent focus:border-gray-600 focus:outline-none font-serif text-gray-700 placeholder-gray-400"
                                    placeholder="Email Address"
                                />
                            </div>
                        </div>

                        <div className="elegant-divider"></div>

                        {/* Attendance */}
                        <div className="text-center">
                            <div className="grid grid-cols-2 gap-4">
                                <label className="cursor-pointer">
                                    <input
                                        type="radio"
                                        name="attending"
                                        value="yes"
                                        checked={formData.attending === 'yes'}
                                        onChange={handleInputChange}
                                        className="sr-only"
                                        required
                                    />
                                    <div className={`p-4 border transition-all duration-200 ${formData.attending === 'yes'
                                        ? 'border-gray-600 text-gray-800'
                                        : 'border-gray-300 text-gray-500 hover:border-gray-400'
                                        }`}>
                                        <div className="font-serif">Joyfully Accepts</div>
                                    </div>
                                </label>

                                <label className="cursor-pointer">
                                    <input
                                        type="radio"
                                        name="attending"
                                        value="no"
                                        checked={formData.attending === 'no'}
                                        onChange={handleInputChange}
                                        className="sr-only"
                                        required
                                    />
                                    <div className={`p-4 border transition-all duration-200 ${formData.attending === 'no'
                                        ? 'border-gray-600 text-gray-800'
                                        : 'border-gray-300 text-gray-500 hover:border-gray-400'
                                        }`}>
                                        <div className="font-serif">Regretfully Declines</div>
                                    </div>
                                </label>
                            </div>
                        </div>

                        {/* Guest Count - Only show if attending */}
                        {formData.attending === 'yes' && (
                            <div>
                                <select
                                    id="guestCount"
                                    name="guestCount"
                                    value={formData.guestCount}
                                    onChange={handleInputChange}
                                    className="w-full p-4 border-b border-gray-300 bg-transparent focus:border-gray-600 focus:outline-none font-serif text-gray-700"
                                    required
                                >
                                    <option value="1">1 Guest</option>
                                    <option value="2">2 Guests</option>
                                    <option value="3">3 Guests</option>
                                    <option value="4">4+ Guests</option>
                                </select>
                            </div>
                        )}

                        {/* Message */}
                        <div>
                            <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleInputChange}
                                rows={4}
                                className="w-full p-4 border-b border-gray-300 bg-transparent focus:border-gray-600 focus:outline-none font-serif text-gray-700 placeholder-gray-400 resize-none"
                                placeholder="Message for Marlon & Tin"
                            />
                        </div>

                        <div className="elegant-divider"></div>

                        {/* Submit Button */}
                        <div className="text-center">
                            <button
                                type="submit"
                                className="btn-elegant"
                            >
                                Send Response
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
}