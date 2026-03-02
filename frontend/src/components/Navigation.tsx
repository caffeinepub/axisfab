import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'Contact', href: '#contact' },
];

export default function Navigation() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (href: string) => {
        setMobileOpen(false);
        const el = document.querySelector(href);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 nav-blur ${
                scrolled
                    ? 'bg-steel-900/95 border-b border-steel-700 shadow-steel'
                    : 'bg-steel-950/80 border-b border-transparent'
            }`}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 md:h-20">
                    {/* Logo */}
                    <button
                        onClick={() => handleNavClick('#home')}
                        className="flex items-center gap-3 group"
                        aria-label="AXISFAB Home"
                    >
                        <img
                            src="/assets/generated/axisfab-logo.dim_400x120.png"
                            alt="AXISFAB Logo"
                            className="h-8 md:h-10 w-auto object-contain"
                            onError={(e) => {
                                (e.target as HTMLImageElement).style.display = 'none';
                            }}
                        />
                        <span className="font-heading font-900 text-2xl md:text-3xl tracking-widest text-foreground group-hover:text-amber-500 transition-colors">
                            AXISFAB
                        </span>
                    </button>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <button
                                key={link.href}
                                onClick={() => handleNavClick(link.href)}
                                className="px-4 py-2 text-sm font-body font-500 tracking-wider uppercase text-steel-200 hover:text-amber-500 transition-colors relative group"
                            >
                                {link.label}
                                <span className="absolute bottom-0 left-4 right-4 h-px bg-amber-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                            </button>
                        ))}
                        <Button
                            onClick={() => handleNavClick('#contact')}
                            className="ml-4 bg-amber-500 hover:bg-amber-600 text-steel-950 font-heading font-700 tracking-widest uppercase text-sm px-6 rounded-none border-0"
                        >
                            Get a Quote
                        </Button>
                    </nav>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden p-2 text-steel-200 hover:text-amber-500 transition-colors"
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label="Toggle menu"
                    >
                        {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileOpen && (
                <div className="md:hidden bg-steel-900/98 border-t border-steel-700 nav-blur">
                    <nav className="container mx-auto px-4 py-4 flex flex-col gap-1">
                        {navLinks.map((link) => (
                            <button
                                key={link.href}
                                onClick={() => handleNavClick(link.href)}
                                className="text-left px-4 py-3 text-base font-body font-500 tracking-wider uppercase text-steel-200 hover:text-amber-500 hover:bg-steel-800 transition-colors rounded-sm"
                            >
                                {link.label}
                            </button>
                        ))}
                        <Button
                            onClick={() => handleNavClick('#contact')}
                            className="mt-2 bg-amber-500 hover:bg-amber-600 text-steel-950 font-heading font-700 tracking-widest uppercase rounded-none"
                        >
                            Get a Quote
                        </Button>
                    </nav>
                </div>
            )}
        </header>
    );
}
