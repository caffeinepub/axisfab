import { useRef } from 'react';
import {
    Cog,
    Layers,
    Wrench,
    Hammer,
    Gauge,
    ClipboardList,
    ChevronDown,
    MapPin,
    Phone,
    Mail,
    Heart,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import Navigation from '@/components/Navigation';
import ContactForm from '@/components/ContactForm';

const SERVICES = [
    {
        icon: Cog,
        title: 'Mechanical Design Solutions',
        description:
            'End-to-end mechanical engineering design services — from concept development to detailed engineering drawings ready for production.',
    },
    {
        icon: Layers,
        title: '2D & 3D CAD Modeling',
        description:
            'Precise 2D drafting and full 3D parametric modeling using industry-standard CAD tools, delivering accurate digital representations of your components.',
    },
    {
        icon: Wrench,
        title: 'Machine Component Design',
        description:
            'Custom design of machine components optimized for performance, durability, and manufacturability — tailored to your operational requirements.',
    },
    {
        icon: Hammer,
        title: 'Fabrication Work',
        description:
            'Structural and industrial fabrication services covering mild steel, stainless steel, and alloy materials for frames, enclosures, and assemblies.',
    },
    {
        icon: Gauge,
        title: 'Precision Machining Services',
        description:
            'High-tolerance CNC and conventional machining for complex parts, ensuring tight dimensional accuracy and superior surface finish.',
    },
    {
        icon: ClipboardList,
        title: 'Job Work Orders & Vendor Support',
        description:
            'Flexible job work order processing and dedicated vendor support to integrate seamlessly into your supply chain and production schedules.',
    },
];

const STATS = [
    { value: '500+', label: 'Projects Completed' },
    { value: '15+', label: 'Years Experience' },
    { value: '100%', label: 'Quality Assured' },
    { value: '24/7', label: 'Technical Support' },
];

function scrollToSection(id: string) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
}

export default function App() {
    const servicesRef = useRef<HTMLElement>(null);

    return (
        <div className="min-h-screen bg-background text-foreground font-body">
            <Navigation />

            {/* ─── HERO ─────────────────────────────────────────────── */}
            <section
                id="home"
                className="relative min-h-screen flex items-center justify-center overflow-hidden"
            >
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="/assets/generated/hero-bg.dim_1920x1080.png"
                        alt="Industrial workshop background"
                        className="w-full h-full object-cover object-center"
                    />
                    {/* Dark overlay with gradient */}
                    <div className="absolute inset-0 bg-gradient-to-b from-steel-950/85 via-steel-950/70 to-steel-950/95" />
                    {/* Subtle grid pattern overlay */}
                    <div
                        className="absolute inset-0 opacity-10"
                        style={{
                            backgroundImage:
                                'linear-gradient(oklch(0.72 0.18 55 / 0.3) 1px, transparent 1px), linear-gradient(90deg, oklch(0.72 0.18 55 / 0.3) 1px, transparent 1px)',
                            backgroundSize: '60px 60px',
                        }}
                    />
                </div>

                {/* Hero Content */}
                <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
                    {/* Eyebrow */}
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-amber-500/40 bg-amber-500/10 mb-8">
                        <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                        <span className="text-amber-500 font-body font-500 text-xs tracking-[0.2em] uppercase">
                            Engineering Excellence
                        </span>
                    </div>

                    {/* Company Name */}
                    <h1 className="font-heading font-900 text-6xl sm:text-7xl md:text-8xl lg:text-9xl tracking-[0.08em] uppercase mb-4 leading-none">
                        <span className="text-gradient-amber">AXIS</span>
                        <span className="text-foreground">FAB</span>
                    </h1>

                    {/* Tagline */}
                    <p className="font-heading font-600 text-xl sm:text-2xl md:text-3xl tracking-wide text-steel-200 max-w-3xl mx-auto mb-4 uppercase">
                        Complete Engineering Solutions
                    </p>
                    <p className="font-body font-300 text-base sm:text-lg text-steel-300 max-w-2xl mx-auto mb-12 leading-relaxed">
                        Mechanical Design · Fabrication · Precision Machining
                    </p>

                    {/* CTAs */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Button
                            onClick={() => scrollToSection('services')}
                            className="bg-amber-500 hover:bg-amber-600 text-steel-950 font-heading font-700 tracking-widest uppercase text-sm px-10 h-12 rounded-none border-0 hover:shadow-amber-glow transition-all duration-200 w-full sm:w-auto"
                        >
                            Explore Services
                        </Button>
                        <Button
                            onClick={() => scrollToSection('contact')}
                            variant="outline"
                            className="border-steel-400 text-steel-200 hover:bg-steel-800 hover:border-amber-500 hover:text-amber-500 font-heading font-700 tracking-widest uppercase text-sm px-10 h-12 rounded-none transition-all duration-200 w-full sm:w-auto"
                        >
                            Request a Quote
                        </Button>
                    </div>

                    {/* Scroll indicator */}
                    <button
                        onClick={() => scrollToSection('services')}
                        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-steel-400 hover:text-amber-500 transition-colors"
                        aria-label="Scroll to services"
                    >
                        <span className="text-xs font-body tracking-widest uppercase">Scroll</span>
                        <ChevronDown size={20} className="animate-bounce" />
                    </button>
                </div>
            </section>

            {/* ─── STATS BAR ────────────────────────────────────────── */}
            <div className="bg-amber-500 py-6">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:divide-x md:divide-steel-950/20">
                        {STATS.map((stat) => (
                            <div key={stat.label} className="text-center px-4">
                                <div className="font-heading font-900 text-3xl md:text-4xl text-steel-950 tracking-tight">
                                    {stat.value}
                                </div>
                                <div className="font-body font-500 text-xs tracking-widest uppercase text-steel-800 mt-1">
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ─── SERVICES ─────────────────────────────────────────── */}
            <section id="services" ref={servicesRef} className="py-24 bg-steel-900">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Section Header */}
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-3 mb-4">
                            <span className="h-px w-12 bg-amber-500" />
                            <span className="text-amber-500 font-body font-500 text-xs tracking-[0.25em] uppercase">
                                What We Do
                            </span>
                            <span className="h-px w-12 bg-amber-500" />
                        </div>
                        <h2 className="font-heading font-800 text-4xl sm:text-5xl md:text-6xl tracking-wide uppercase text-foreground mb-4">
                            Our Specializations
                        </h2>
                        <p className="font-body text-steel-300 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
                            From concept to completion, AXISFAB delivers precision-engineered solutions
                            across the full spectrum of mechanical and industrial services.
                        </p>
                    </div>

                    {/* Services Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {SERVICES.map((service, index) => {
                            const Icon = service.icon;
                            return (
                                <article
                                    key={service.title}
                                    className="group relative bg-steel-800 border border-steel-700 hover:border-amber-500/50 p-8 transition-all duration-300 hover:shadow-amber-glow hover:-translate-y-1"
                                    style={{ animationDelay: `${index * 0.1}s` }}
                                >
                                    {/* Corner accent */}
                                    <div className="absolute top-0 right-0 w-0 h-0 border-l-[24px] border-l-transparent border-t-[24px] border-t-amber-500/30 group-hover:border-t-amber-500/60 transition-colors" />

                                    {/* Icon */}
                                    <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mb-6 group-hover:bg-amber-500/20 group-hover:border-amber-500/60 transition-all duration-300">
                                        <Icon className="w-6 h-6 text-amber-500" />
                                    </div>

                                    {/* Content */}
                                    <h3 className="font-heading font-700 text-xl tracking-wide uppercase text-foreground mb-3 group-hover:text-amber-400 transition-colors">
                                        {service.title}
                                    </h3>
                                    <p className="font-body text-steel-300 text-sm leading-relaxed">
                                        {service.description}
                                    </p>

                                    {/* Bottom accent line */}
                                    <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-amber-500 group-hover:w-full transition-all duration-500" />
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ─── WHY CHOOSE US ────────────────────────────────────── */}
            <section className="py-24 bg-steel-950 relative overflow-hidden">
                {/* Background accent */}
                <div className="absolute inset-0 opacity-5"
                    style={{
                        backgroundImage: 'radial-gradient(circle at 20% 50%, oklch(0.72 0.18 55) 0%, transparent 60%)',
                    }}
                />
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        {/* Left: Text */}
                        <div>
                            <div className="inline-flex items-center gap-3 mb-4">
                                <span className="h-px w-12 bg-amber-500" />
                                <span className="text-amber-500 font-body font-500 text-xs tracking-[0.25em] uppercase">
                                    Why AXISFAB
                                </span>
                            </div>
                            <h2 className="font-heading font-800 text-4xl sm:text-5xl tracking-wide uppercase text-foreground mb-6">
                                Precision Meets<br />
                                <span className="text-gradient-amber">Performance</span>
                            </h2>
                            <p className="font-body text-steel-300 text-base leading-relaxed mb-8">
                                AXISFAB combines deep engineering expertise with state-of-the-art manufacturing
                                capabilities to deliver solutions that meet the most demanding industrial standards.
                                Our integrated approach ensures seamless execution from design to delivery.
                            </p>

                            <ul className="space-y-4">
                                {[
                                    'ISO-compliant quality management processes',
                                    'Experienced team of certified engineers',
                                    'Advanced CNC machining & fabrication equipment',
                                    'Rapid prototyping and short lead times',
                                    'Comprehensive vendor and job work support',
                                ].map((item) => (
                                    <li key={item} className="flex items-start gap-3">
                                        <span className="w-5 h-5 bg-amber-500/10 border border-amber-500/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                                            <span className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                                        </span>
                                        <span className="font-body text-steel-200 text-sm">{item}</span>
                                    </li>
                                ))}
                            </ul>

                            <Button
                                onClick={() => scrollToSection('contact')}
                                className="mt-10 bg-amber-500 hover:bg-amber-600 text-steel-950 font-heading font-700 tracking-widest uppercase text-sm px-10 h-12 rounded-none border-0 hover:shadow-amber-glow transition-all duration-200"
                            >
                                Start Your Project
                            </Button>
                        </div>

                        {/* Right: Feature boxes */}
                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { icon: Gauge, title: 'Tight Tolerances', desc: 'Machining to ±0.005mm accuracy' },
                                { icon: Cog, title: 'Full Design Suite', desc: 'CAD/CAM integrated workflow' },
                                { icon: Hammer, title: 'Heavy Fabrication', desc: 'Structural steel up to 50T' },
                                { icon: ClipboardList, title: 'Fast Turnaround', desc: 'Expedited job work processing' },
                            ].map((feat) => {
                                const FeatIcon = feat.icon;
                                return (
                                    <div
                                        key={feat.title}
                                        className="bg-steel-800 border border-steel-700 p-6 hover:border-amber-500/40 transition-colors"
                                    >
                                        <FeatIcon className="w-7 h-7 text-amber-500 mb-4" />
                                        <h4 className="font-heading font-700 text-base tracking-wide uppercase text-foreground mb-1">
                                            {feat.title}
                                        </h4>
                                        <p className="font-body text-steel-400 text-xs leading-relaxed">
                                            {feat.desc}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── CONTACT ──────────────────────────────────────────── */}
            <section id="contact" className="py-24 bg-steel-900">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Section Header */}
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-3 mb-4">
                            <span className="h-px w-12 bg-amber-500" />
                            <span className="text-amber-500 font-body font-500 text-xs tracking-[0.25em] uppercase">
                                Get In Touch
                            </span>
                            <span className="h-px w-12 bg-amber-500" />
                        </div>
                        <h2 className="font-heading font-800 text-4xl sm:text-5xl md:text-6xl tracking-wide uppercase text-foreground mb-4">
                            Request a Quote
                        </h2>
                        <p className="font-body text-steel-300 max-w-xl mx-auto text-base leading-relaxed">
                            Tell us about your project. Our engineering team will review your requirements
                            and provide a detailed proposal.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 max-w-6xl mx-auto">
                        {/* Contact Info */}
                        <aside className="lg:col-span-2 space-y-8">
                            <div>
                                <h3 className="font-heading font-700 text-xl tracking-wide uppercase text-foreground mb-6">
                                    Direct Contact
                                </h3>
                                <div className="space-y-4">
                                    {/* Phone */}
                                    <a
                                        href="tel:8431198645"
                                        className="flex items-start gap-4 group"
                                    >
                                        <div className="w-10 h-10 bg-amber-500/10 border border-amber-500/30 flex items-center justify-center flex-shrink-0 group-hover:bg-amber-500/20 group-hover:border-amber-500/60 transition-all duration-200">
                                            <Phone className="w-4 h-4 text-amber-500" />
                                        </div>
                                        <div>
                                            <p className="font-body font-500 text-xs tracking-widest uppercase text-steel-400 mb-0.5">
                                                Mobile
                                            </p>
                                            <p className="font-body text-steel-200 text-sm group-hover:text-amber-400 transition-colors">
                                                +91 84311 98645
                                            </p>
                                        </div>
                                    </a>

                                    {/* Email */}
                                    <a
                                        href="mailto:axisfab857@gmail.com"
                                        className="flex items-start gap-4 group"
                                    >
                                        <div className="w-10 h-10 bg-amber-500/10 border border-amber-500/30 flex items-center justify-center flex-shrink-0 group-hover:bg-amber-500/20 group-hover:border-amber-500/60 transition-all duration-200">
                                            <Mail className="w-4 h-4 text-amber-500" />
                                        </div>
                                        <div>
                                            <p className="font-body font-500 text-xs tracking-widest uppercase text-steel-400 mb-0.5">
                                                Email
                                            </p>
                                            <p className="font-body text-steel-200 text-sm group-hover:text-amber-400 transition-colors break-all">
                                                axisfab857@gmail.com
                                            </p>
                                        </div>
                                    </a>

                                    {/* Location */}
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 bg-amber-500/10 border border-amber-500/30 flex items-center justify-center flex-shrink-0">
                                            <MapPin className="w-4 h-4 text-amber-500" />
                                        </div>
                                        <div>
                                            <p className="font-body font-500 text-xs tracking-widest uppercase text-steel-400 mb-0.5">
                                                Location
                                            </p>
                                            <p className="font-body text-steel-200 text-sm">
                                                Industrial Area, India
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Response time note */}
                            <div className="border border-amber-500/20 bg-amber-500/5 p-5">
                                <p className="font-body text-steel-300 text-sm leading-relaxed">
                                    <span className="text-amber-500 font-500">Quick Response:</span>{' '}
                                    Our engineering team typically responds within 24 hours with a
                                    preliminary assessment of your project requirements.
                                </p>
                            </div>
                        </aside>

                        {/* Contact Form */}
                        <div className="lg:col-span-3">
                            <ContactForm />
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── FOOTER ───────────────────────────────────────────── */}
            <footer className="bg-steel-950 border-t border-steel-800">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
                        {/* Brand */}
                        <div>
                            <div className="flex items-center gap-3 mb-4">
                                <img
                                    src="/assets/generated/axisfab-logo.dim_400x120.png"
                                    alt="AXISFAB"
                                    className="h-8 w-auto"
                                />
                            </div>
                            <p className="font-body text-steel-400 text-sm leading-relaxed max-w-xs">
                                Complete engineering solutions — mechanical design, precision fabrication,
                                and CNC machining for industrial excellence.
                            </p>
                        </div>

                        {/* Services */}
                        <div>
                            <h4 className="font-heading font-700 text-sm tracking-[0.2em] uppercase text-foreground mb-5">
                                Services
                            </h4>
                            <ul className="space-y-2.5">
                                {[
                                    'Mechanical Design',
                                    '2D & 3D CAD Modeling',
                                    'Machine Component Design',
                                    'Fabrication Work',
                                    'Precision Machining',
                                    'Job Work & Vendor Support',
                                ].map((s) => (
                                    <li key={s}>
                                        <button
                                            onClick={() => scrollToSection('services')}
                                            className="font-body text-steel-400 text-sm hover:text-amber-500 transition-colors text-left"
                                        >
                                            {s}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Contact Us */}
                        <div>
                            <h4 className="font-heading font-700 text-sm tracking-[0.2em] uppercase text-foreground mb-5">
                                Contact Us
                            </h4>
                            <ul className="space-y-3">
                                <li>
                                    <a
                                        href="tel:8431198645"
                                        className="flex items-center gap-3 group"
                                    >
                                        <Phone className="w-4 h-4 text-amber-500 flex-shrink-0" />
                                        <span className="font-body text-steel-400 text-sm group-hover:text-amber-400 transition-colors">
                                            +91 84311 98645
                                        </span>
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="mailto:axisfab857@gmail.com"
                                        className="flex items-center gap-3 group"
                                    >
                                        <Mail className="w-4 h-4 text-amber-500 flex-shrink-0" />
                                        <span className="font-body text-steel-400 text-sm group-hover:text-amber-400 transition-colors break-all">
                                            axisfab857@gmail.com
                                        </span>
                                    </a>
                                </li>
                                <li>
                                    <div className="flex items-center gap-3">
                                        <MapPin className="w-4 h-4 text-amber-500 flex-shrink-0" />
                                        <span className="font-body text-steel-400 text-sm">
                                            Industrial Area, India
                                        </span>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Bottom bar */}
                    <div className="border-t border-steel-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <p className="font-body text-steel-500 text-xs tracking-wide">
                            © {new Date().getFullYear()} AXISFAB. All rights reserved.
                        </p>
                        <p className="font-body text-steel-500 text-xs flex items-center gap-1.5">
                            Built with{' '}
                            <Heart className="w-3 h-3 text-amber-500 fill-amber-500" />{' '}
                            using{' '}
                            <a
                                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname || 'axisfab')}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-amber-500 hover:text-amber-400 transition-colors"
                            >
                                caffeine.ai
                            </a>
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
