import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '../ui/Button';
import { cn } from '../../lib/utils';

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#' },
        { name: 'Fleet', href: '#fleet' },
        { name: 'Services', href: '#services' },
        { name: 'How It Works', href: '#how-it-works' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <nav
            className={cn(
                'fixed top-0 left-0 w-full z-50 transition-all duration-300',
                isScrolled ? 'bg-background/80 backdrop-blur-md shadow-lg py-4' : 'bg-transparent py-6'
            )}
        >
            <div className="rounded-full max-w-7xl mx-auto flex items-center justify-between">
                {/* Logo */}
                <a href="#" className="flex-shrink-0">
                    <span className="text-2xl font-heading font-semibold text-white tracking-widest uppercase">
                        Car <span className="text-primary">Rental</span>
                    </span>
                </a>

                {/* Desktop Nav */}
                <div className="hidden lg:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-zinc-300 hover:text-primary font-heading font-medium tracking-wide uppercase transition-colors"
                        >
                            {link.name}
                        </a>
                    ))}
                </div>

                {/* CTA Button */}
                <div className="hidden lg:block">
                    <Button variant="primary" size="sm" onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
                        Book Now
                    </Button>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="lg:hidden text-zinc-300 hover:text-white"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Nav Panel */}
            <div
                className={cn(
                    'lg:hidden w-full md:w-[60%] fixed h-screen right-0 bg-background/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center transition-transform duration-300 transform',
                    isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
                )}
            >
                <div className="flex flex-col items-center space-y-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="text-4xl font-heading font-bold text-white hover:text-primary tracking-widest uppercase transition-colors"
                        >
                            {link.name}
                        </a>
                    ))}
                    <Button
                        variant="primary"
                        size="lg"
                        className="mt-8 text-xl px-12"
                        onClick={() => {
                            setIsMobileMenuOpen(false);
                            document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
                        }}
                    >
                        Book Now
                    </Button>
                </div>
            </div>
        </nav>
    );
}
