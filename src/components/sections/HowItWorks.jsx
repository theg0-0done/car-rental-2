import { AnimatedSection } from '../ui/AnimatedSection';
import { SectionTitle } from '../ui/SectionTitle';
import { Button } from '../ui/Button';
import { UserPlus, CarFront, KeySquare, ParkingCircle } from 'lucide-react';
import mainImage from "../../assets/transparent-ferrari.png"

export function HowItWorks() {
    const steps = [
        { num: '01', title: 'Create Account', desc: 'Sign up securely in 2 minutes', icon: UserPlus },
        { num: '02', title: 'Choose Vehicle', desc: 'Select from our varied premium fleet', icon: CarFront },
        { num: '03', title: 'Unlock & Go', desc: 'Pick up your keys or get it delivered', icon: KeySquare },
        { num: '04', title: 'Park & Finish', desc: 'Return safely with zero hassle', icon: ParkingCircle },
    ];

    return (
        <section id="how-it-works" className="py-24 bg-surface relative overflow-hidden">
            {/* Decorative background gradients */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
                <SectionTitle
                    subtitle="Simple Process"
                    title="How It Works?"
                />

                <div className="relative flex flex-col items-center justify-center gap-42 md:gap-90 lg:gap-42">

                    {/* Left Steps (01, 02) */}
                    <div className="flex md:justify-around flex-col md:flex-row gap-8 w-full ">
                        {steps.slice(0, 2).map((step, i) => (
                            <AnimatedSection key={step.num} delayClass={i === 0 ? 'delay-100' : 'delay-200'} className="relative flex flex-col items-center md:items-start whitespace-nowrap group border border-primary p-4 rounded-3xl">
                                <div className="flex items-center gap-4 mb-3">
                                    <div className="w-12 h-12 rounded-lg bg-background flex flex-shrink-0 items-center justify-center border border-primary/20 group-hover:border-primary group-hover:shadow-[0_0_15px_theme('colors.primary/40')] transition-all duration-300">
                                        <step.icon className="w-6 h-6 text-primary" />
                                    </div>
                                    <h3 className="text-2xl font-heading text-white group-hover:text-primary transition-colors">{step.title}</h3>
                                </div>
                                <p className="text-zinc-400 font-body">{step.desc}</p>
                                <span style={{ position: 'absolute' }} className="absolute top-0 text-9xl font-heading font-black text-white/5 mt-2 absolute md:relative -z-10 -translate-y-8 md:translate-y-0">{step.num}</span>
                            </AnimatedSection>
                        ))}
                    </div>

                    {/* Center Phone Mockup */}
                    <AnimatedSection delayClass="delay-300" className="absolute z-2 w-full lg:w-1/2 ">
                        <img src={mainImage} alt="main image" />
                    </AnimatedSection>

                    {/* Right Steps (03, 04) */}
                    <div className="flex md:justify-between flex-col md:flex-row gap-8 lg:px-12 w-full">
                        {steps.slice(2, 4).map((step, i) => (
                            <AnimatedSection key={step.num} delayClass={i === 0 ? 'delay-400' : 'delay-500'} className="relative flex flex-col items-center md:items-start whitespace-nowrap text-center md:text-left group border border-primary p-4 rounded-3xl">
                                <div className="flex items-center flex-row-reverse md:flex-row gap-4 mb-3">
                                    <div className="w-12 h-12 rounded-lg bg-background flex flex-shrink-0 items-center justify-center border border-primary/20 group-hover:border-primary group-hover:shadow-[0_0_15px_theme('colors.primary/40')] transition-all duration-300">
                                        <step.icon className="w-6 h-6 text-primary" />
                                    </div>
                                    <h3 className="text-2xl font-heading text-white group-hover:text-primary transition-colors">{step.title}</h3>
                                </div>
                                <p className="text-zinc-400 font-body">{step.desc}</p>
                                <span style={{position: 'absolute'}} className="absolute top-0 text-9xl font-heading font-black text-white/5 mt-2 absolute md:relative -z-10 -translate-y-8 md:translate-y-0">{step.num}</span>
                            </AnimatedSection>
                        ))}
                    </div>

                </div>

            </div>
        </section>
    );
}
