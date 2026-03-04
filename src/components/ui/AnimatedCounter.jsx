import { useState, useEffect } from 'react';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';

export function AnimatedCounter({ end, suffix = '', duration = 2000, startWhenVisible = true }) {
    const [count, setCount] = useState(0);
    const [ref, isIntersecting] = useIntersectionObserver({ threshold: 0.5 });
    const [hasStarted, setHasStarted] = useState(false);

    useEffect(() => {
        // Only start if it's visible or if we don't care about visibility
        if (startWhenVisible && !isIntersecting) return;
        if (hasStarted) return; // Don't restart

        setHasStarted(true);

        let startTime = null;
        const endValue = parseFloat(end);

        // Determine number of decimal places for formatting
        const isFloat = end.toString().includes('.');
        const decimalPlaces = isFloat ? end.toString().split('.')[1].length : 0;

        const animate = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);

            // Easing function (easeOutExpo)
            const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

            const currentCount = endValue * easeProgress;
            setCount(currentCount.toFixed(decimalPlaces));

            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                setCount(end); // Ensure exact final value
            }
        };

        requestAnimationFrame(animate);

    }, [end, duration, isIntersecting, startWhenVisible, hasStarted]);

    return (
        <span ref={ref} className="tabular-nums">
            {count}{suffix}
        </span>
    );
}
