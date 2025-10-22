'use client';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-white/60 border-t border-gray-200 py-12 backdrop-blur-sm">
            <div className="container mx-auto px-6 text-center">
                <div className="max-w-md mx-auto">
                    <h3 className="font-script text-3xl text-gray-800 mb-6">Marlon & Tin</h3>

                    <div className="elegant-divider mb-8"></div>

                    <p className="font-serif text-gray-600 mb-6">27.12.2025</p>

                    <p className="text-sm font-serif text-gray-500">
                        Made with love for our special day
                    </p>
                </div>
            </div>
        </footer>
    );
}