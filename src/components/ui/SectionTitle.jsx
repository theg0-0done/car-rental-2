import { cn } from '../../lib/utils';
import { AnimatedSection } from './AnimatedSection';

export function SectionTitle({ title, subtitle, className, align = 'center' }) {
    return (
        <AnimatedSection className={cn(
            'flex flex-col gap-4 mb-16',
            align === 'center' ? 'items-center text-center' : 'items-start text-left',
            className
        )}>
            {subtitle && (
                <span className="text-primary font-bold uppercase tracking-widest text-sm">
                    {subtitle}
                </span>
            )}
            <h2 className="text-4xl md:text-5xl font-heading text-white">
                {title}
            </h2>
        </AnimatedSection>
    );
}
