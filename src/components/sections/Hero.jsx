import { Button } from '../ui/Button';
import { AnimatedSection } from '../ui/AnimatedSection';
import bgVideo from '../../assets/hero-bg.mp4';

export function Hero() {
    return (
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden pt-20">
            {/* Video Background */}
            <div className="absolute inset-0 z-0">
                <video
                    src={bgVideo}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover"
                ></video>
                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-background/50" />
            </div>

            {/* Content Container */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between">

                {/* Text Content */}
                <div className="flex-1 text-left z-20">
                    <AnimatedSection className="max-w-full lg:max-w-4xl">
                        <h1 className="text-[2.8rem] md:text-7xl lg:text-8xl font-heading font-black text-white uppercase tracking-wide">
                            Book Fast,
                            <br />
                            <span className="text-primary block">Drive Soon</span>
                        </h1>

                        <p className="mt-6 mb-8 text-zinc-300 text-lg md:text-xl font-body italic border-l-4 border-primary pl-4 py-1">
                            "The best rental car in Morocco... Excellent service!"
                        </p>

                        <div className="flex flex-col lg:flex-row gap-4 w-full md:w-[75%]">
                            <Button size="lg" onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
                                Book Now
                            </Button>
                            <Button variant="secondary" size="lg" onClick={() => document.getElementById('fleet').scrollIntoView({ behavior: 'smooth' })}>
                                View Fleet
                            </Button>
                        </div>
                    </AnimatedSection>
                </div>
            </div>

            {/* Scroll Down Indicator */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
                <div className="w-8 h-12 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
                    <div className="w-1 h-3 bg-primary rounded-full animate-pulse" />
                </div>
            </div>
        </section>
    );
}
