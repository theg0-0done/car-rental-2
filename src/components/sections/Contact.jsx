import { AnimatedSection } from '../ui/AnimatedSection';
import { SectionTitle } from '../ui/SectionTitle';
import { Button } from '../ui/Button';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export function Contact() {
    return (
        <section id="contact" className="py-24 bg-surface relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-primary/5 blur-[120px] rounded-tr-full pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
                <SectionTitle
                    subtitle="Get In Touch"
                    title="Reserve Your Ride Today"
                />

                <div className="mt-16 flex flex-col lg:flex-row gap-16">

                    {/* Contact Information */}
                    <AnimatedSection className="w-full lg:w-1/2 flex flex-col gap-8 justify-center">
                        <h3 className="text-3xl font-heading text-white mb-4">Contact Information</h3>

                        <div className="space-y-6">
                            {[
                                { icon: Phone, title: 'Call Us Now', detail: '+212 600 000 000', detail2: '+212 500 000 000' },
                                { icon: Mail, title: 'Send an Email', detail: 'contact@najemcar.ma', detail2: 'support@najemcar.ma' },
                                { icon: MapPin, title: 'Our Location', detail: 'Avenue Mohammed V, Sefrou, Morocco', detail2: 'Free delivery to Fez available.' },
                                { icon: Clock, title: 'Working Hours', detail: 'Mon - Sun: 8:00 AM - 10:00 PM', detail2: '24/7 Roadside Assistance' },
                            ].map((info, i) => (
                                <div key={i} className="flex gap-4 group">
                                    <div className="w-12 h-12 rounded-full bg-background border border-primary/20 flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:border-primary transition-colors duration-300">
                                        <info.icon className="w-5 h-5 text-primary group-hover:text-white transition-colors" />
                                    </div>
                                    <div>
                                        <h4 className="text-white font-heading text-lg mb-1 tracking-wide">{info.title}</h4>
                                        <p className="text-zinc-400 font-body text-sm">{info.detail}</p>
                                        <p className="text-zinc-400 font-body text-sm">{info.detail2}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </AnimatedSection>

                    {/* Google Map */}
                    <AnimatedSection delayClass="delay-200" className="w-full lg:w-1/2">
                        <div className="w-full h-[450px] md:h-[600px] lg:h-full min-h-[450px] bg-zinc-900 rounded-3xl border border-white/5 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d13257.92529837683!2d-4.8459755!3d33.8256958!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd9f9b13a1cf0fc7%3A0xeb6cf0118d7a0c38!2sNajem%20Car%20%3A%20Location%20de%20voitures!5e0!3m2!1sen!2sma!4v1772637510492!5m2!1sen!2sma"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                className="w-full h-full grayscale hover:grayscale-0 transition-all duration-700"
                            ></iframe>
                        </div>
                    </AnimatedSection>
                </div>
            </div>
        </section>
    );
}
