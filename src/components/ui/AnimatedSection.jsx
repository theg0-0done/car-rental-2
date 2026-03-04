import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { cn } from '../../lib/utils';

export function AnimatedSection({
    children,
    className,
    delayClass = '',
    as: Component = 'section',
    ...props
}) {
    const [ref, isIntersecting] = useIntersectionObserver({ threshold: 0.1 });

    return (
        <Component
            ref={ref}
            className={cn(
                'reveal-hidden',
                isIntersecting && 'reveal-visible',
                delayClass,
                className
            )}
            {...props}
        >
            {children}
        </Component>
    );
}
