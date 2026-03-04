import { AnimatedSection } from '../ui/AnimatedSection';
import { SectionTitle } from '../ui/SectionTitle';

export function About() {
    return (
        <section id="about" className="py-24 bg-background overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center gap-16">
                {/* Text Column */}
                <div className="flex-1 w-full text-zinc-300 font-body text-lg leading-relaxed">
                    <SectionTitle
                        align="left"
                        subtitle="Get To Know Us More"
                        title="Premium Car Rental Agency in Sefrou"
                        className="mb-8"
                    />

                    <AnimatedSection delayClass="delay-200">
                        <p className="mb-6">
                            Najem Car is your trusted partner for premium car rentals in Morocco. We pride ourselves on delivering outstanding quality, unmatched professionalism, and a fleet that caters to every journey.
                        </p>
                        <p className="mb-8">
                            Whether you need a sleek sports car for a weekend getaway, a spacious SUV for family travel, or a reliable compact for city driving, we provide <strong className="text-white font-medium">competitive prices</strong> and top-tier customer service. Additionally, we offer <strong className="text-white font-medium">Free Delivery to Fez</strong>, ensuring a seamless experience from booking to driving.
                        </p>

                        <div className="pt-4 border-t border-white/10 flex items-center gap-6">
                            <div className="w-16 h-16 rounded-full bg-surface flex items-center justify-center border border-primary/30">
                                <span className="text-primary font-heading font-bold text-2xl">10+</span>
                            </div>
                            <div>
                                <span className="block text-white font-heading font-medium tracking-wide text-xl">Years of Experience</span>
                                <span className="text-zinc-500 text-sm">Serving clients worldwide</span>
                            </div>
                        </div>
                    </AnimatedSection>
                </div>

                 {/* Images Column */}
                <div className="flex-1 w-full relative">
                    <AnimatedSection className="relative z-10 w-4/5 ml-auto translate-y-8">
                        <img
                            src="https://images.unsplash.com/photo-1542362567-b07e54358753?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGNhcnxlbnwwfHwwfHx8MA%3D%3D"
                            alt="Red Sports Car"
                            className="rounded-lg shadow-[0_20px_50px_rgba(43,82,219,0.2)] w-full h-auto object-cover"
                        />
                        <div className="absolute -inset-2 bg-primary/20 blur-xl -z-10 rounded-full" />
                    </AnimatedSection>

                    <AnimatedSection delayClass="delay-200" className="absolute top-0 left-0 w-3/5 z-20 -translate-y-8 transform hover:-translate-y-12 transition-transform duration-500">
                        <img
                            src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=1200"
                            alt="Luxury Car Interior"
                            className="rounded-lg shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-4 border-surface w-full h-auto object-cover"
                        />
                    </AnimatedSection>
                </div>

            </div>
        </section>
    );
}
