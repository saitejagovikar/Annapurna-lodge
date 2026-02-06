import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-white py-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center text-slate-500 text-sm">
                    <p className="mb-2">City Central Lodge – Budget Rooms in huzurabad</p>
                    <p>© {new Date().getFullYear()} City Central Lodge. All rights reserved. Crafted with excellence.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
