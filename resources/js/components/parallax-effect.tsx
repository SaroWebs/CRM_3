import { useState, useEffect, useRef } from 'react';

export function ParallaxEffect() {
    const [mouseX, setMouseX] = useState(0);
    const [mouseY, setMouseY] = useState(0);
    const reducedMotion = useRef(false);

    // Check for reduced motion on mount
    useEffect(() => {
        const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
        reducedMotion.current = mql.matches;
        const listener = () => {
            setMouseX(0);
            setMouseY(0);
        };
        mql.addEventListener('change', listener);
        return () => mql.removeEventListener('change', listener);
    }, []);

    // Don't track mouse if reduced motion is preferred
    useEffect(() => {
        if (reducedMotion.current) return;

        let active = true;

        const handleMouseMove = (e: MouseEvent) => {
            setMouseX(e.clientX);
            setMouseY(e.clientY);
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => {
            if (active) {
                window.removeEventListener('mousemove', handleMouseMove);
            }
        };
    }, [reducedMotion.current]);

    return (
        <div
            className="relative overflow-hidden"
            style={{
                background:
                    'linear-gradient(180deg, var(--background) 0%, var(--card) 100%)',
            }}
        >
            {/* Layer 1: Slowest (0.2x) - Furthest background */}
            <div
                className="absolute inset-0 bg-gradient-to-b from-teal-50 via-white to-teal-50 dark:from-neutral-900 dark:to-neutral-900"
                style={{
                    transform: `translateX(${mouseX * 0.2}px) translateY(${mouseY * 0.2}px)`,
                    transition: reducedMotion.current
                        ? 'none'
                        : 'transform 0.1s ease-out',
                }}
            />

            {/* Layer 2: Medium speed (0.4x) */}
            <div
                className="absolute inset-0 bg-gradient-to-br from-teal-100/30 via-white/20 to-teal-100/30 opacity-30 dark:from-teal-900/30 dark:to-neutral-900/30"
                style={{
                    transform: `translateX(${mouseX * 0.4}px) translateY(${mouseY * 0.4}px)`,
                    transition: reducedMotion.current
                        ? 'none'
                        : 'transform 0.1s ease-out',
                }}
            />

            {/* Layer 3: Faster (0.6x) - Foreground elements */}
            <div
                className="absolute inset-0"
                style={{
                    transform: `translateX(${mouseX * 0.6}px) translateY(${mouseY * 0.6}px)`,
                    transition: reducedMotion.current
                        ? 'none'
                        : 'transform 0.1s ease-out',
                }}
            >
                {/* Placeholder content - would contain actual cards/elements */}
                <div className="absolute top-1/3 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-xl bg-teal-100 opacity-60 dark:bg-neutral-800" />
            </div>

            {/* Layer 4: Fastest (0.8x) - Closest elements */}
            <div
                className="absolute inset-0 opacity-20"
                style={{
                    transform: `translateX(${mouseX * 0.8}px) translateY(${mouseY * 0.8}px)`,
                    transition: reducedMotion.current
                        ? 'none'
                        : 'transform 0.1s ease-out',
                }}
            >
                <div className="rounded-yellow-100 absolute right-1/2 bottom-1/3 h-32 w-32 -translate-x-1/2 -translate-y-1/2 opacity-40 dark:bg-neutral-800" />
            </div>
        </div>
    );
}
