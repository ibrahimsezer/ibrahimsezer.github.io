import React, { useEffect, useState } from 'react';

const NAV_ITEMS = [
    {
        id: 'about',
        label: 'About',
        activeClass: 'bg-cyan-500/20 text-cyan-300 ring-1 ring-cyan-400/50',
        hoverClass: 'hover:bg-[#F5F5F5] hover:text-[#06B6D4]',
        icon: (
            <svg className="lucide lucide-rocket text-cyan-400 shrink-0" strokeLinejoin="round" strokeLinecap="round" strokeWidth={2} stroke="currentColor" fill="none" viewBox="0 0 24 24" height={17} width={17} xmlns="http://www.w3.org/2000/svg">
                <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
                <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
                <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
                <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
            </svg>
        ),
    },
    {
        id: 'skills',
        label: 'Skills',
        activeClass: 'bg-blue-500/20 text-blue-300 ring-1 ring-blue-400/50',
        hoverClass: 'hover:bg-[#F5F5F5] hover:text-[#60A5FA]',
        icon: (
            <svg className="lucide lucide-newspaper text-blue-400 shrink-0" strokeLinejoin="round" strokeLinecap="round" strokeWidth={2} stroke="currentColor" fill="none" viewBox="0 0 24 24" height={17} width={17} xmlns="http://www.w3.org/2000/svg">
                <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
                <path d="M18 14h-8" />
                <path d="M15 18h-5" />
                <path d="M10 6h8v4h-8V6Z" />
            </svg>
        ),
    },
    {
        id: 'projects',
        label: 'Projects',
        activeClass: 'bg-yellow-500/20 text-yellow-300 ring-1 ring-yellow-400/50',
        hoverClass: 'hover:bg-[#F5F5F5] hover:text-[#FACC14]',
        icon: (
            <svg className="lucide lucide-sticky-note text-yellow-400 shrink-0" strokeLinejoin="round" strokeLinecap="round" strokeWidth={2} stroke="currentColor" fill="none" viewBox="0 0 24 24" height={17} width={17} xmlns="http://www.w3.org/2000/svg">
                <path d="M15.5 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V8.5L15.5 3Z" />
                <path d="M15 3v6h6" />
            </svg>
        ),
    },
    {
        id: 'publications',
        label: 'Papers',
        ariaLabel: 'Publications',
        activeClass: 'bg-purple-500/25 text-purple-300 ring-1 ring-purple-400/50',
        hoverClass: 'hover:bg-[#F5F5F5] hover:text-[#A855F7]',
        icon: (
            <svg className="lucide lucide-book-open text-purple-400 shrink-0" strokeLinejoin="round" strokeLinecap="round" strokeWidth={2} stroke="currentColor" fill="none" viewBox="0 0 24 24" height={17} width={17} xmlns="http://www.w3.org/2000/svg">
                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
            </svg>
        ),
    },
    {
        id: 'contact',
        label: 'Contact',
        activeClass: 'bg-orange-500/20 text-orange-300 ring-1 ring-orange-400/50',
        hoverClass: 'hover:bg-[#F5F5F5] hover:text-[#FB923C]',
        icon: (
            <svg className="lucide lucide-mail text-orange-400 shrink-0" strokeLinejoin="round" strokeLinecap="round" strokeWidth={2} stroke="currentColor" fill="none" viewBox="0 0 24 24" height={17} width={17} xmlns="http://www.w3.org/2000/svg">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
        ),
    },
];

const NavigationButton = () => {
    const [activeSection, setActiveSection] = useState('');

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            {
                rootMargin: '-30% 0px -55% 0px',
                threshold: 0.05,
            }
        );

        NAV_ITEMS.forEach(({ id }) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, []);

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <nav
            aria-label="Primary section navigation"
            className="flex items-center justify-between md:justify-center gap-1.5 sm:gap-2 bg-zinc-950/70 backdrop-blur-md p-1.5 sm:p-2 rounded-2xl border border-white/10 shadow-2xl"
        >
            {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                    <button
                        key={item.id}
                        type="button"
                        onClick={() => scrollToSection(item.id)}
                        aria-label={item.ariaLabel || item.label}
                        aria-current={isActive ? 'true' : undefined}
                        className={`cursor-pointer relative inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-xl text-xs sm:text-sm font-medium transition-all h-10 sm:h-9 px-2.5 sm:px-3.5 flex-1 md:flex-initial ${
                            isActive
                                ? item.activeClass
                                : `bg-zinc-900/80 text-gray-200 ${item.hoverClass}`
                        }`}
                    >
                        {item.icon}
                        <span className="hidden sm:inline truncate">{item.label}</span>
                    </button>
                );
            })}
        </nav>
    );
};

export default NavigationButton;
