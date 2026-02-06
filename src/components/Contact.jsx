import React from "react";
import { Phone, Mail } from "lucide-react";

const Contact = () => {
    return (
        <section id="contact" className="py-14 sm:py-20 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4">

                {/* Header */}
                <div className="text-center mb-8 sm:mb-12">
                    <h2 className="text-red-600 text-xs tracking-widest uppercase">
                        Contact
                    </h2>
                    <h3 className="text-2xl sm:text-4xl font-bold">
                        We’re Ready To Help You
                    </h3>
                    <p className="mt-2 text-slate-600 text-sm sm:text-base">
                        Call or email us anytime.
                    </p>
                </div>

                {/* Layout */}
                <div className="flex flex-col gap-8">

                    {/* Cards Container */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                        {/* Call */}
                        <a
                            href="tel:+919876543210"
                            className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4 bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
                        >
                            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                <Phone className="text-red-600" />
                            </div>
                            <div>
                                <h4 className="font-semibold text-lg">Call Us</h4>
                                <p className="text-slate-600 text-sm">
                                    +91 98765 43210
                                </p>
                            </div>
                        </a>

                        {/* Email */}
                        <a
                            href="mailto:annapunalodge@gmail.com"
                            className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4 bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
                        >
                            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                <Mail className="text-red-600" />
                            </div>
                            <div>
                                <h4 className="font-semibold text-lg">Email Us</h4>
                                <p className="text-slate-600 text-sm">
                                    annapunalodge@gmail.com
                                </p>
                            </div>
                        </a>
                    </div>

                    {/* Map */}
                    <div className="rounded-xl overflow-hidden shadow h-[300px] sm:h-[450px] lg:h-[500px]">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15162.530142080444!2d79.4080841!3d18.180834!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a33354bb576306b%3A0xbfea455287e1c341!2sAnnapurna%20Lodge%20AC%20%26%20Non-AC!5e0!3m2!1sen!2sin!4v1770357482200!5m2!1sen!2sin"
                            className="w-full h-full border-0"
                            loading="lazy"
                            allowFullScreen
                            title="Annapurna Lodge Map"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Contact;
