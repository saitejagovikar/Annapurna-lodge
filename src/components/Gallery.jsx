import React from 'react';

const Gallery = () => {
    const images = [
        { url: "/images/Screenshot 2026-02-06 at 11.00.10 AM.png", span: "md:col-span-2 md:row-span-2" },
        { url: "/images/Screenshot 2026-02-06 at 11.00.35 AM.png", span: "" },
        { url: "/images/Screenshot 2026-02-06 at 11.01.16 AM.png", span: "" },
        { url: "/images/Screenshot 2026-02-06 at 11.01.36 AM.png", span: "md:col-span-2" },
        { url: "/images/Screenshot 2026-02-06 at 11.02.07 AM.png", span: "" },
    ];

    return (
        <section id="gallery" className="py-24 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-red-600 font-bold tracking-widest uppercase mb-3">Visual Tour</h2>
                    <h3 className="text-4xl font-bold text-slate-900">Captured Moments</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[250px]">
                    {images.map((img, index) => (
                        <div
                            key={index}
                            className={`group overflow-hidden rounded-2xl relative cursor-pointer ${img.span}`}
                        >
                            <img
                                src={img.url}
                                alt={`City Central Lodge Gallery - Exterior and Interior View ${index + 1}`}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all duration-500" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Gallery;
