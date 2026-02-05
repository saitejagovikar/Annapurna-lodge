import React from 'react';
import { Wifi, Thermometer, Car, Utensils, ShieldCheck, Clock } from 'lucide-react';

const Amenities = () => {
    const amenities = [
        { name: 'WiFi', icon: <Wifi />, desc: 'Available for all guests.' },
        { name: 'AC / Non-AC', icon: <Thermometer />, desc: 'Choose as per your preference.' },
        { name: 'Parking', icon: <Car />, desc: 'Safe space for your vehicle.' },
        { name: 'Room Service', icon: <Utensils />, desc: 'Available on request.' },
        { name: 'Security', icon: <ShieldCheck />, desc: 'Safe and secure stay.' },
        { name: 'Hot Water', icon: <Clock />, desc: 'Available 24/7.' },
    ];

    return (
        <section id="amenities" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-red-600 font-bold tracking-widest uppercase mb-3">Amenities</h2>
                        <h3 className="text-4xl font-bold text-slate-900 mb-6">Basic Essentials</h3>
                        <p className="text-slate-600 text-lg mb-10 leading-relaxed">
                            We provide all the necessary facilities to ensure you have a comfortable and convenient stay while you are in town.
                        </p>
                        <div className="grid grid-cols-2 gap-6">
                            <div className="bg-slate-50 p-6 rounded-2xl text-center">
                                <span className="block text-3xl font-bold text-slate-900">Prime</span>
                                <span className="text-slate-500 text-sm italic">Town Location</span>
                            </div>
                            <div className="bg-slate-50 p-6 rounded-2xl text-center">
                                <span className="block text-3xl font-bold text-slate-900">24/7</span>
                                <span className="text-slate-500 text-sm italic">Service</span>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 md:gap-6">
                        {amenities.map((item, index) => (
                            <div key={index} className="p-4 md:p-8 border border-slate-100 rounded-3xl hover:border-red-200 hover:bg-red-50/30 transition-all group flex flex-col items-center text-center">
                                <div className="w-12 h-12 md:w-14 md:h-14 bg-red-600 text-white rounded-2xl flex items-center justify-center mb-4 md:mb-6 transition-transform duration-300 group-hover:-translate-y-2 group-hover:rotate-3 shadow-md">
                                    {React.cloneElement(item.icon, { size: 24 })}
                                </div>
                                <h4 className="text-base md:text-lg font-bold text-slate-900 mb-1 md:mb-2 font-jakarta">{item.name}</h4>
                                <p className="text-slate-500 text-[10px] md:text-xs leading-relaxed line-clamp-2 font-jakarta">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Amenities;
