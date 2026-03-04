import { AnimatedSection } from '../ui/AnimatedSection';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, ArrowRight } from 'lucide-react';

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-background pt-24 pb-8 border-t border-white/10 relative overflow-hidden">

            {/* Background Watermark */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none z-0 overflow-hidden">
                <span className="text-[15vw] font-heading font-black text-white/[0.02] tracking-tighter whitespace-nowrap block w-full select-none">
                    NAJEM CAR
                </span>
            </div>

            <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">

                    {/* Brand Info */}
                    <AnimatedSection className="flex flex-col gap-6">
                        <a href="#" className="inline-block">
                            <span className="text-3xl font-heading font-bold text-white tracking-widest uppercase">
                                Najem <span className="text-primary">Car</span>
                            </span>
                        </a>
                        <p className="text-zinc-400 font-body leading-relaxed max-w-sm">
                            Premium car rental agency based in Sefrou, Morocco. Experience luxury, comfort, and reliability with our top-tier fleet and exceptional service.
                        </p>
                        <div className="flex gap-4">
                            {[Facebook, Instagram, Twitter].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 rounded-full bg-surface border border-white/10 flex items-center justify-center text-zinc-400 hover:bg-primary hover:text-white hover:border-primary transition-all duration-300 hover:-translate-y-1">
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </AnimatedSection>

                    {/* Quick Links */}
                    <AnimatedSection delayClass="delay-100">
                        <h4 className="text-white font-heading font-bold uppercase tracking-widest mb-6">Quick Links</h4>
                        <ul className="space-y-4">
                            {['Home', 'About Us', 'Services', 'How It Works', 'Contact'].map((link, i) => (
                                <li key={i}>
                                    <a href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} className="text-zinc-400 font-body hover:text-primary transition-colors flex items-center group">
                                        <ArrowRight size={14} className="mr-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-primary" />
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </AnimatedSection>

                    {/* Fleet Categories */}
                    <AnimatedSection delayClass="delay-200">
                        <h4 className="text-white font-heading font-bold uppercase tracking-widest mb-6">Our Fleet</h4>
                        <ul className="space-y-4">
                            {['Sport & Performance', 'SUV & Family', 'Comfort', 'Economy'].map((link, i) => (
                                <li key={i}>
                                    <a href="#fleet" className="text-zinc-400 font-body hover:text-primary transition-colors flex items-center group">
                                        <ArrowRight size={14} className="mr-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-primary" />
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </AnimatedSection>

                    {/* Contact Direct */}
                    <AnimatedSection delayClass="delay-300">
                        <h4 className="text-white font-heading font-bold uppercase tracking-widest mb-6">Reach Out</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-zinc-400 font-body">
                                <MapPin size={18} className="text-primary mt-1 flex-shrink-0" />
                                <span>Avenue Mohammed V, Sefrou, Morocco</span>
                            </li>
                            <li className="flex items-center gap-3 text-zinc-400 font-body">
                                <Phone size={18} className="text-primary flex-shrink-0" />
                                <span>+212 600 000 000</span>
                            </li>
                            <li className="flex items-center gap-3 text-zinc-400 font-body">
                                <Mail size={18} className="text-primary flex-shrink-0" />
                                <span>contact@najemcar.ma</span>
                            </li>
                        </ul>
                    </AnimatedSection>

                </div>

                {/* Bottom Bar */}
                <AnimatedSection delayClass="delay-500" className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-zinc-500 font-body text-sm text-center md:text-left">
                        &copy; {currentYear} Najem Car. All rights reserved.
                    </p>
                    <p className="text-zinc-500 font-body text-sm text-center md:text-right">built by <strong>Said Fateh</strong></p>
                </AnimatedSection>
            </div>
        </footer>
    );
}
