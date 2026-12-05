import { cn } from '@/lib/utils';
import { useState, useRef, useCallback } from 'react';

export function Slider({
    id,
    min,
    max,
    step,
    defaultValue,
    label,
}: {
    id: string;
    min: number;
    max: number;
    step: number;
    defaultValue: number;
    label: string;
}) {
    const [value, setValue] = useState(defaultValue);

    return (
        <div className="space-y-2">
            <label className="text-xs font-medium text-muted-foreground">{label}</label>
            <input
                id={id}
                type="range"
                min={min}
                max={max}
                step={step}
                value={value}
                onChange={(e) => setValue(Number(e.target.value))}
                className={cn(
                    'w-full h-2 rounded-md appearance-none cursor-pointer',
                    'bg-neutral-200 dark:bg-neutral-800',
                    'track'
                )}
            />
            <div className="flex justify-between text-xs text-muted-foreground">
                <span>{min}</span>
                <span>{max}</span>
            </div>
        </div>
    );
}

export function SliderThumb({
    value,
    min,
    max,
    step,
    onChange,
    label,
}: {
    value: number;
    min: number;
    max: number;
    step: number;
    onChange: (value: number) => void;
    label: string;
}) {
    const [thumbX, setThumbX] = useState(0);
    const handleMouseMoveRef = useRef<(e: MouseEvent) => void>();

    const handleMouseMove = useCallback((e: MouseEvent) => {
        const target = e.currentTarget as HTMLElement;
        const rect = target.getBoundingClientRect();
        const percent = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        const range = max - min;
        const newValue = Math.round(min + percent * range / step) * step;
        setThumbX(percent * 100);
        onChange(newValue);
    }, [min, max, step, onChange]);

    const handleMouseUp = useCallback(() => {
        if (handleMouseMoveRef.current) {
            document.removeEventListener('mousemove', handleMouseMoveRef.current);
        }
        document.removeEventListener('mouseup', handleMouseUp);
    }, []);

    const handleMouseDown = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        e.preventDefault();
        handleMouseMoveRef.current = handleMouseMove;
        document.addEventListener('mousemove', handleMouseMoveRef.current);
        document.addEventListener('mouseup', handleMouseUp);
    }, [handleMouseMove, handleMouseUp]);

    return (
        <div onMouseDown={handleMouseDown} className="relative">
            <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={value}
                readOnly
                className="absolute w-full h-full opacity-0 cursor-pointer"
            />
            <div
                className={cn(
                    'absolute -bottom-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-teal-500 text-white font-bold text-xs',
                    `translateX(-50%) translateY(${thumbX}%)`
                )}
                role="button"
                aria-label={label + ' slider'}
                tabIndex={0}
                onMouseUp={handleMouseUp}
            >
                {value}
            </div>
        </div>
    );
}