import { AnimatedSection } from '../ui/AnimatedSection';
import { SectionTitle } from '../ui/SectionTitle';
import { Clock, MapPin, Users, Tag, ShieldCheck, CalendarCheck } from 'lucide-react';

export function Services() {
    const services = [
        { icon: Clock, title: '24h Availability', desc: 'Book anytime, anywhere. Our support team is always ready to assist you day or night.' },
        { icon: MapPin, title: 'Free Delivery to Fez', desc: 'Enjoy the convenience of free vehicle delivery to Fez city limits for your rentals.' },
        { icon: Users, title: 'Professional Team', desc: 'Our experienced staff ensures a smooth and welcoming rental experience from start to finish.' },
        { icon: Tag, title: 'Competitive Pricing', desc: 'Get the best value for your money with our transparent pricing and no hidden fees.' },
        { icon: ShieldCheck, title: 'Clean & Insured Vehicles', desc: 'Drive with peace of mind in fully insured, thoroughly sanitized, and well-maintained cars.' },
        { icon: CalendarCheck, title: 'Flexible Booking', desc: 'Modify or cancel your dates with ease to match your changing travel plans.' },
    ];

    return (
        <section id="services" className="py-24 bg-surface relative">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <SectionTitle
                    subtitle="Why Choose Us"
                    title="Premium Services For You"
                />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
                    {services.map((service, index) => (
                        <AnimatedSection
                            key={index}
                            delayClass={`delay-${(index % 3 + 1) * 100}`}
                        >
                            <div className="bg-background rounded-2xl p-8 border border-white/5 hover:border-primary/40 transition-all duration-300 group hover:-translate-y-2 hover:shadow-[0_15px_30px_rgba(0,0,0,0.4)]">
                                <div className="w-14 h-14 rounded-xl bg-surface border border-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors">
                                    <service.icon className="w-7 h-7 text-primary" />
                                </div>
                                <h3 className="text-xl font-heading text-white mb-3 tracking-wide">{service.title}</h3>
                                <p className="text-zinc-400 font-body leading-relaxed">
                                    {service.desc}
                                </p>
                            </div>
                        </AnimatedSection>
                    ))}
                </div>
            </div>
        </section>
    );
}
