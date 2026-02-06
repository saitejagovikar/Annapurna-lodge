import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY || document.documentElement.scrollTop;
            setIsScrolled(currentScrollY > 20);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        // Initial check
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'Rooms', href: '#rooms' },
        { name: 'Amenities', href: '#amenities' },
        { name: 'Gallery', href: '#gallery' },
        { name: 'Contact', href: '#contact' },
    ];

    const whatsappUrl = "https://wa.me/91XXXXXXXXXX?text=Hello%20I%20want%20to%20book%20a%20room%20at%20City%20Central%20Lodge";

    return (
        <nav className={`fixed inset-x-0 z-50 transition-all duration-300 ${isScrolled || isOpen ? 'bg-white shadow-lg py-3' : 'bg-transparent py-5'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    <div className="flex-shrink-0">
                        <h1 className={`text-2xl font-bold tracking-tight font-jakarta ${isScrolled || isOpen ? 'text-slate-900' : 'text-white'}`}>
                            City Central Lodge
                        </h1>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-8">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors font-jakarta ${isScrolled || isOpen ? 'text-slate-700 hover:text-red-600' : 'text-gray-100 hover:text-white'
                                        }`}
                                >
                                    {link.name}
                                </a>
                            ))}
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-red-600 text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-red-700 transition-all"
                            >
                                Book Now
                            </a>
                        </div>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className={`inline-flex items-center justify-center p-2 rounded-md ${isScrolled || isOpen ? 'text-slate-700' : 'text-white'
                                } hover:outline-none focus:outline-none`}
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white shadow-xl absolute top-full left-0 w-full animate-in fade-in slide-in-from-top-4 duration-300">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className="block px-3 py-4 text-base font-medium text-slate-700 hover:bg-slate-50 rounded-md"
                            >
                                {link.name}
                            </a>
                        ))}
                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block w-full text-center bg-red-600 text-white px-3 py-4 rounded-md text-base font-medium mt-4"
                        >
                            Book Now
                        </a>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
