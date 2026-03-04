import { useState } from 'react';
import { AnimatedSection } from '../ui/AnimatedSection';
import { Button } from '../ui/Button';
import { cn } from '../../lib/utils';
import { Settings, Gauge, Key, BatteryCharging } from 'lucide-react';

export function TopDeals() {
    const [activeTab, setActiveTab] = useState('RENT');
    const tabs = ['RENT', 'BUY', 'SELL'];

    return (
        <section className="py-24 bg-background relative border-t border-white/5">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <AnimatedSection className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
                    <h2 className="text-5xl md:text-7xl font-heading font-black text-white tracking-widest uppercase relative pointer-events-none">
                        TOP <span className="text-primary mr-2">DEALS</span>
                        {/* Watermark effect behind text */}
                        <span className="absolute -top-6 -left-4 text-8xl md:text-9xl text-white/5 font-black z-[-1]">
                            DEALS
                        </span>
                    </h2>
                </AnimatedSection>

                {activeTab === 'RENT' && (
                    <AnimatedSection delayClass="delay-200" className="w-full bg-surface border border-primary/20 rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                        <div className="flex flex-col lg:flex-row">
                            {/* Image Side */}
                            <div className="w-full lg:w-[55%] relative h-[400px] lg:h-auto overflow-hidden group">
                                <div className="absolute top-6 left-6 z-10 bg-red-600 text-white text-xs font-bold px-4 py-2 rounded-full uppercase tracking-wider animate-pulse shadow-[0_0_15px_rgba(220,38,38,0.5)]">
                                    Available Now
                                </div>
                                <img
                                    src="https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGNhcnxlbnwwfHwwfHx8MA%3D%3D"
                                    alt="Hyundai Ionic 5"
                                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-l from-surface to-transparent pointer-events-none" />
                            </div>

                            {/* Content Side */}
                            <div className="w-full lg:w-[45%] p-8 lg:p-12 flex flex-col justify-center relative z-10 -mt-10 lg:mt-0 bg-surface rounded-t-3xl lg:rounded-none">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <span className="text-primary font-heading tracking-widest uppercase text-sm font-bold mb-1 block">Featured Electric</span>
                                        <h3 className="text-3xl lg:text-5xl font-heading font-black text-white uppercase">Hyundai Ioniq 5</h3>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-3xl lg:text-4xl font-heading font-bold text-primary block">70€</span>
                                        <span className="text-zinc-500 text-sm">/ 10h</span>
                                    </div>
                                </div>

                                <p className="text-zinc-400 font-body leading-relaxed mb-8">
                                    Experience the future of driving with the Hyundai Ioniq 5. Ultra-fast charging, sleek retro-modern design, and an incredibly spacious interior make this the ultimate rental choice.
                                </p>

                                <div className="grid grid-cols-2 gap-y-6 gap-x-4 mb-10">
                                    {[
                                        { icon: Gauge, label: 'Range', value: '480 km' },
                                        { icon: Settings, label: 'Transmission', value: 'Automatic' },
                                        { icon: BatteryCharging, label: 'Engine', value: '225 HP Dual' },
                                        { icon: Key, label: 'Seats', value: '5 Adults' },
                                    ].map((spec, i) => (
                                        <div key={i} className="flex items-center gap-3 border-l-2 border-primary/30 pl-3">
                                            <spec.icon className="w-5 h-5 text-primary" />
                                            <div>
                                                <span className="block text-zinc-500 text-xs uppercase tracking-wider">{spec.label}</span>
                                                <span className="block text-white font-medium">{spec.value}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <Button size="lg" className="w-full md:w-auto" onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
                                    Book This Deal Now
                                </Button>
                            </div>
                        </div>
                    </AnimatedSection>
                )}

                {activeTab !== 'RENT' && (
                    <AnimatedSection delayClass="delay-200" className="w-full h-64 bg-surface border border-white/5 rounded-3xl flex items-center justify-center">
                        <p className="text-zinc-400 font-heading text-xl uppercase tracking-widest text-center">
                            Exciting {activeTab.toLowerCase()} deals coming soon! <br />
                            <span className="text-sm text-zinc-600 normal-case mt-2 block">Check back later or contact us.</span>
                        </p>
                    </AnimatedSection>
                )}

            </div>
        </section>
    );
}
