import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SectionTitle } from '../ui/SectionTitle';
import { AnimatedSection } from '../ui/AnimatedSection';
import { Button } from '../ui/Button';

export function Fleet() {
    const cars = [
        {
            id: 1,
            category: 'Sport & Performance',
            name: 'Mercedes-Benz C63 AMG',
            price: '150€',
            image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&q=80&w=800',
            specs: 'V8 BiTurbo • 510 HP • Auto'
        },
        {
            id: 2,
            category: 'SUV & Family',
            name: 'Range Rover Velar',
            price: '120€',
            image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&q=80&w=800',
            specs: '5 Seats • AWD • Auto'
        },
        {
            id: 3,
            category: 'Comfort',
            name: 'Hyundai Accent 2024',
            price: '40€',
            image: 'https://images.unsplash.com/photo-1629897048514-3dd7414cdfce?auto=format&fit=crop&q=80&w=800',
            specs: '5 Seats • Economy • Manual'
        },
        {
            id: 4,
            category: 'Economy',
            name: 'Dacia Duster',
            price: '35€',
            image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800',
            specs: '5 Seats • Compact SUV • Manual'
        }
    ];

    const [currentIndex, setCurrentIndex] = useState(0);

    const prev = () => setCurrentIndex(i => (i === 0 ? cars.length - 1 : i - 1));
    const next = () => setCurrentIndex(i => (i === cars.length - 1 ? 0 : i + 1));

    return (
        <section id="fleet" className="py-24 bg-background overflow-hidden relative border-y border-white/5">
            <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <SectionTitle
                        subtitle="Our Fleet"
                        title="Choose the perfect car for your journey"
                        align="left"
                        className="mb-0 max-w-2xl"
                    />
                    <AnimatedSection className="flex gap-4">
                        <button
                            onClick={prev}
                            className="w-12 h-12 rounded-full border border-zinc-700 flex items-center justify-center text-white hover:bg-primary hover:border-primary transition-all duration-300"
                        >
                            <ChevronLeft />
                        </button>
                        <button
                            onClick={next}
                            className="w-12 h-12 rounded-full border border-zinc-700 flex items-center justify-center text-white hover:bg-primary hover:border-primary transition-all duration-300"
                        >
                            <ChevronRight />
                        </button>
                    </AnimatedSection>
                </div>

                {/* Carousel Container */}
                <AnimatedSection delayClass="delay-200" className="relative">
                    <div className="overflow-hidden lg:bg-surface py-2 rounded-2xl">
                        <div
                            className="flex transition-transform duration-500 ease-out"
                            style={{ transform: `translateX(-${currentIndex * (100 / (window.innerWidth < 768 ? 1 : 3))}%)` }}
                        >
                            {cars.map((car, index) => (
                                <div
                                    key={car.id}
                                    className="w-full md:w-2/3 lg:w-1/3 flex-shrink-0 px-4"
                                >
                                    <div className="bg-surface border border-primary/10 rounded-2xl overflow-hidden group hover:border-primary/50 transition-all duration-300 hover:shadow-[0_10px_30px_rgba(43,82,219,0.15)] flex flex-col h-full">

                                        <div className="relative h-64 overflow-hidden bg-zinc-900">
                                            <div className="absolute top-4 left-4 z-10 bg-primary/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                                                {car.category}
                                            </div>
                                            <img
                                                src={car.image}
                                                alt={car.name}
                                                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                            />
                                        </div>

                                        <div className="p-6 flex flex-col flex-grow">
                                            <h3 className="text-2xl font-heading text-white mb-2">{car.name}</h3>
                                            <p className="text-zinc-400 text-sm mb-6">{car.specs}</p>

                                            <div className="mt-auto flex items-center justify-between">
                                                <div>
                                                    <span className="text-2xl font-heading font-bold text-white">{car.price}</span>
                                                    <span className="text-zinc-500 text-sm">/day</span>
                                                </div>
                                                <Button size="sm" onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
                                                    Rent Now
                                                </Button>
                                            </div>
                                        </div>

                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </AnimatedSection>
            </div>
        </section>
    );
}
