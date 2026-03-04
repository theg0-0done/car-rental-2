import { AnimatedSection } from '../ui/AnimatedSection';
import { SectionTitle } from '../ui/SectionTitle';
import { Button } from '../ui/Button';

export function Booking() {
    return (
        <section id="booking" className="relative py-24 min-h-screen flex items-center overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=2000"
                    alt="Booking Background"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-background/90 md:bg-background/80" />
            </div>

            <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
                <div className="flex flex-col-reverse lg:flex-row gap-16 items-center">

                    {/* Left Half: Booking Form */}
                    <AnimatedSection className="w-full lg:w-1/2">
                        <div className="backdrop-blur-xl rounded-3xl p-8 md:p-10 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                            <h3 className="text-3xl font-heading text-white mb-2">Request Booking</h3>
                            <p className="text-zinc-400 font-body mb-8">Fill out the form below and we will contact you to confirm your reservation.</p>

                            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Name */}
                                    <div className="space-y-2">
                                        <label className="text-sm font-heading tracking-wider text-zinc-300 uppercase">Full Name</label>
                                        <input
                                            type="text"
                                            placeholder="John Doe"
                                            className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                                        />
                                    </div>
                                    {/* Phone */}
                                    <div className="space-y-2">
                                        <label className="text-sm font-heading tracking-wider text-zinc-300 uppercase">Phone Number</label>
                                        <input
                                            type="tel"
                                            placeholder="+212 600 000 000"
                                            className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                                        />
                                    </div>
                                    {/* Pick-up */}
                                    <div className="space-y-2">
                                        <label className="text-sm font-heading tracking-wider text-zinc-300 uppercase">Pick-up Date</label>
                                        <input
                                            type="datetime-local"
                                            className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors [color-scheme:dark]"
                                        />
                                    </div>
                                    {/* Return */}
                                    <div className="space-y-2">
                                        <label className="text-sm font-heading tracking-wider text-zinc-300 uppercase">Return Date</label>
                                        <input
                                            type="datetime-local"
                                            className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors [color-scheme:dark]"
                                        />
                                    </div>
                                    {/* Car Type */}
                                    <div className="space-y-2 md:col-span-2">
                                        <label className="text-sm font-heading tracking-wider text-zinc-300 uppercase">Car Type Preferred</label>
                                        <select className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors appearance-none">
                                            <option value="">Select a car type...</option>
                                            <option value="economy">Economy (e.g., Dacia Duster)</option>
                                            <option value="comfort">Comfort (e.g., Hyundai Accent)</option>
                                            <option value="suv">SUV & Family (e.g., Range Rover)</option>
                                            <option value="sport">Sport & Performance (e.g., Mercedes AMG)</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="pt-2">
                                    <Button type="submit" size="lg" className="w-full group">
                                        Submit Request
                                        <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                                    </Button>
                                </div>
                            </form>
                        </div>
                    </AnimatedSection>

                    {/* Right Half: Text */}
                    <AnimatedSection delayClass="delay-200" style={{ textAlign: 'left' }} className="w-full lg:w-1/2 flex flex-col justify-center text-left">
                        <SectionTitle
                            subtitle="Ready To Drive?"
                            title="Your Journey Starts Here"
                        />
                        <p className="mt-6 text-zinc-300 font-body text-lg leading-relaxed">
                            Experience the thrill of the open road with Najem Car. Whether you're planning a weekend getaway, a business trip, or simply need a reliable vehicle, we have the perfect car for you.
                        </p>
                        <div className="mt-10 flex justify-around">
                            <div>
                                <h4 className="text-4xl font-heading text-primary font-bold mb-2">100+</h4>
                                <p className="text-zinc-400 font-body">Premium Cars in Fleet</p>
                            </div>
                            <div>
                                <h4 className="text-4xl font-heading text-primary font-bold mb-2">24/7</h4>
                                <p className="text-zinc-400 font-body">Customer Support</p>
                            </div>
                            <div>
                                <h4 className="text-4xl font-heading text-primary font-bold mb-2">Free</h4>
                                <p className="text-zinc-400 font-body">Delivery to Fez</p>
                            </div>
                        </div>
                    </AnimatedSection>
                </div>
            </div>
        </section>
    );
}
