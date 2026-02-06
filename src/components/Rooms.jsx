import React, { useState, useEffect, useRef } from "react";
import {
    Wifi,
    Tv,
    Coffee,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";

/* ================= SLIDER ================= */

const RoomImageSlider = ({ images, price }) => {
    const [index, setIndex] = useState(0);
    const timer = useRef(null);

    useEffect(() => {
        timer.current = setTimeout(() => {
            setIndex((p) => (p === images.length - 1 ? 0 : p + 1));
        }, 4000);
        return () => clearTimeout(timer.current);
    }, [index]);

    return (
        <div className="relative h-52 sm:h-60 lg:h-72 overflow-hidden rounded-t-2xl">

            {/* Images */}
            <div
                className="flex h-full transition-transform duration-700"
                style={{ transform: `translateX(-${index * 100}%)` }}
            >
                {images.map((img, i) => (
                    <img
                        key={i}
                        src={img}
                        className="w-full h-full object-cover flex-shrink-0"
                        alt="room"
                    />
                ))}
            </div>

            {/* Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

            {/* Price */}
            <div className="absolute top-3 right-3 bg-white/90 px-3 py-1 rounded-full text-xs sm:text-sm font-bold">
                {price}/night
            </div>

            {/* Arrows (desktop only) */}
            <button
                onClick={() => setIndex(index === 0 ? images.length - 1 : index - 1)}
                className="hidden lg:block absolute left-3 top-1/2 -translate-y-1/2 bg-black/40 text-white p-2 rounded-full"
            >
                <ChevronLeft size={18} />
            </button>

            <button
                onClick={() => setIndex(index === images.length - 1 ? 0 : index + 1)}
                className="hidden lg:block absolute right-3 top-1/2 -translate-y-1/2 bg-black/40 text-white p-2 rounded-full"
            >
                <ChevronRight size={18} />
            </button>
        </div>
    );
};

/* ================= ROOMS ================= */

export default function Rooms() {
    const whatsappUrl =
        "https://wa.me/91XXXXXXXXXX?text=Hello%20I%20want%20to%20book%20a%20room";

    const rooms = [
        {
            id: 1,
            name: "Premium AC Room",
            price: "₹1,800",
            images: [
                "/images/Screenshot 2026-02-06 at 11.01.16 AM.png",
                "/images/Screenshot 2026-02-06 at 11.01.36 AM.png",
                "/images/Screenshot 2026-02-06 at 11.02.07 AM.png",
            ],
            features: ["King Bed", "Air Conditioning", "Smart TV", "Wardrobe"],
        },
        {
            id: 2,
            name: "Comfort Non-AC Room",
            price: "₹1,200",
            images: [
                "/images/Screenshot 2026-02-06 at 11.00.10 AM.png",
                "/images/Screenshot 2026-02-06 at 11.00.35 AM.png",
                "/images/Screenshot 2026-02-06 at 11.01.16 AM.png",
            ],
            features: ["King Bed", "Ceiling Fan", "Smart TV", "Wardrobe"],
        },
    ];

    return (
        <section id="rooms" className="py-16 sm:py-20 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4">

                {/* Header */}
                <div className="text-center mb-10 sm:mb-14">
                    <h2 className="text-red-600 text-sm tracking-widest uppercase">
                        Our Rooms
                    </h2>
                    <h3 className="text-3xl sm:text-4xl font-bold">
                        Comfortable Stay
                    </h3>
                    <p className="mt-3 text-slate-600 max-w-xl mx-auto text-sm sm:text-base">
                        Clean rooms, modern amenities, and best prices.
                    </p>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

                    {rooms.map((room) => (
                        <div
                            key={room.id}
                            className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition"
                        >
                            <RoomImageSlider
                                images={room.images}
                                price={room.price}
                            />

                            <div className="p-5">

                                {/* Title */}
                                <h4 className="font-semibold text-lg mb-2">
                                    {room.name}
                                </h4>

                                {/* Features */}
                                <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 mb-4">
                                    {room.features.map((f, i) => (
                                        <span key={i}>• {f}</span>
                                    ))}
                                </div>

                                {/* Icons */}
                                <div className="flex gap-4 text-slate-400 mb-5">
                                    <Wifi size={18} />
                                    <Tv size={18} />
                                    <Coffee size={18} />
                                </div>

                                {/* Button */}
                                <a
                                    href={whatsappUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block bg-slate-900 text-white text-center py-3 rounded-xl font-medium hover:bg-red-600 transition"
                                >
                                    Book Now
                                </a>

                            </div>
                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
}
