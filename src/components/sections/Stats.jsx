import { AnimatedSection } from '../ui/AnimatedSection';
import { AnimatedCounter } from '../ui/AnimatedCounter';

export function Stats() {
    const stats = [
        { number: '100', suffix: '%', label: 'Satisfied Customers' },
        { number: '84', suffix: 'K', label: 'Rentals Completed' },
        { number: '23.1', suffix: 'M', label: 'Km Driven' }
    ];

    return (
        <section className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between py-20 bg-background min-h-[80vh] lg:min-h-[60vh] border-y border-white/5">
            {stats.map((stat, i) => (
                <AnimatedSection
                    key={i}
                    delayClass={`delay-${i * 200}`}
                    className="flex flex-col items-center justify-center text-center pt-8 md:pt-0"
                >
                    <div className="text-6xl md:text-7xl lg:text-8xl font-heading font-black text-white mb-2 tracking-tighter drop-shadow-[0_0_15px_rgba(43,82,219,0.5)] flex items-end justify-center">
                        <AnimatedCounter end={stat.number} duration={2500} />
                        <span className="text-primary ml-1">{stat.suffix}</span>
                    </div>
                    <h4 className="text-lg md:text-xl font-heading text-zinc-400 uppercase tracking-widest">
                        {stat.label}
                    </h4>
                </AnimatedSection>
            ))}
        </section>
    );
}
