import { useState } from 'react';
import { AnimatedSection } from '../ui/AnimatedSection';
import { SectionTitle } from '../ui/SectionTitle';
import { Quote, Star } from 'lucide-react';

export function Testimonials() {
    const reviews = [
        {
            id: 1,
            name: "Zhor Zouine",
            quote: "The best rental car in Morocco… great condition, easy booking, highly recommended!",
            rating: 5
        },
        {
            id: 2,
            name: "Hamza Mssassi",
            quote: "Excellent service, Zakaria and Smail went above and beyond. Real professionals.",
            rating: 5
        },
        {
            id: 3,
            name: "Mohamed Mrabti",
            quote: "Rented a Hyundai Accent 2024, delivered to Fez for free. Very convenient and fast.",
            rating: 5
        }
    ];

    return (
        <section className="py-24 bg-surface relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <SectionTitle
                    subtitle="Happy Clients"
                    title="What People Say About Us"
                />

                <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {reviews.map((review, i) => (
                        <AnimatedSection key={review.id} delayClass={`delay-${(i + 1) * 100}`}>
                            <div className="bg-background rounded-2xl p-8 border border-white/5 relative group hover:-translate-y-2 hover:border-primary/30 transition-all duration-300 h-full flex flex-col">
                                <Quote className="absolute top-6 right-6 w-12 h-12 text-primary/10 group-hover:text-primary/20 transition-colors duration-300" />

                                <div className="flex gap-1 mb-6">
                                    {[...Array(review.rating)].map((_, index) => (
                                        <Star key={index} className="w-5 h-5 fill-primary text-primary" />
                                    ))}
                                </div>

                                <p className="text-zinc-300 font-body text-lg italic mb-8 relative z-10 flex-grow">
                                    "{review.quote}"
                                </p>

                                <div className="flex items-center gap-4 mt-auto">
                                    <div className="w-12 h-12 rounded-full bg-surface border border-primary/20 flex items-center justify-center font-heading font-bold text-white uppercase">
                                        {review.name.charAt(0)}
                                    </div>
                                    <div>
                                        <h4 className="font-heading font-medium text-white tracking-wide">{review.name}</h4>
                                        <span className="text-sm font-body text-zinc-500">Verified Customer</span>
                                    </div>
                                </div>
                            </div>
                        </AnimatedSection>
                    ))}
                </div>
            </div>
        </section>
    );
}
