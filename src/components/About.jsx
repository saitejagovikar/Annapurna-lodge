import React from 'react';

const About = () => {
    return (
        <section id="about" className="py-24 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    <div className="lg:w-1/2 relative">
                        <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
                            <img
                                src="/images/Screenshot 2026-02-06 at 11.00.10 AM.png"
                                alt="About City Central Lodge"
                                className="w-full h-[500px] object-cover"
                            />
                        </div>
                        <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-red-100 rounded-3xl -z-10 animate-pulse" />
                        <div className="absolute -top-6 -left-6 w-64 h-64 bg-slate-100 rounded-3xl -z-10" />
                    </div>

                    <div className="lg:w-1/2">
                        <h2 className="text-red-600 font-bold tracking-widest uppercase mb-3">Our Story</h2>
                        <h3 className="text-4xl font-bold text-slate-900 mb-6">A Legacy of Comfort & Peace</h3>
                        <p className="text-slate-600 text-lg leading-relaxed mb-6">
                            <span className="font-bold text-red-600">City Central Lodge</span> was established with a simple vision: to create a sanctuary where luxury meets serenity. Nestled <span className="underline decoration-red-500 decoration-2 underline-offset-4 font-semibold">in the heart of the city</span>, we offer an intimate experience with only two meticulously maintained rooms, ensuring personalized attention for every guest.
                        </p>
                        <p className="text-slate-600 text-lg leading-relaxed mb-8">
                            Whether you're visiting for business or leisure, our boutique approach allows us to focus on what truly matters—your comfort and peace of mind. Experience the difference of a stay where you're not just a guest, but a valued member of the <span className="font-bold text-red-600">City Central</span> family.
                        </p>
                        <div className="flex gap-8">
                            <div>
                                <span className="block text-2xl font-bold text-slate-900">02</span>
                                <span className="text-slate-500 text-sm">Exclusive Rooms</span>
                            </div>
                            <div className="w-px h-12 bg-slate-200" />
                            <div>
                                <span className="block text-2xl font-bold text-slate-900">10k+</span>
                                <span className="text-slate-500 text-sm">Happy Guests</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
