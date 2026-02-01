import React, { useEffect, useRef, useState } from 'react';
import type { AxisPhase } from '../types';
import { Play, Pause } from 'lucide-react';
import { motion } from 'framer-motion';

interface PressVisualizerProps {
    phases: AxisPhase[];
    spm: number;
}

export const PressVisualizer: React.FC<PressVisualizerProps> = ({ phases, spm }) => {
    const [angle, setAngle] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const requestRef = useRef<number | undefined>(undefined);
    const lastTimeRef = useRef<number | undefined>(undefined);

    const animate = (time: number) => {
        if (lastTimeRef.current !== undefined) {
            const deltaTime = time - lastTimeRef.current;
            // deg/sec = spm * 360 / 60 = spm * 6
            const speed = spm * 6;
            const deltaAngle = (speed * deltaTime) / 1000;
            setAngle(prev => (prev + deltaAngle) % 360);
        }
        lastTimeRef.current = time;
        requestRef.current = requestAnimationFrame(animate);
    };

    useEffect(() => {
        if (isPlaying) {
            requestRef.current = requestAnimationFrame(animate);
        } else {
            lastTimeRef.current = undefined;
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
        }
        return () => {
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
        };
    }, [isPlaying, spm]);

    const togglePlay = () => setIsPlaying(!isPlaying);

    // Helper to get normalized axis position (0 to 1) at current angle
    const getAxisPosition = (axisId: string) => {
        return calculateAxisState(angle, phases, axisId);
    };

    return (
        <div className="bg-card border rounded-lg p-6 shadow-sm flex flex-col gap-6">
            <div className="flex justify-between items-center">
                <h2 className="text-lg font-semibold text-foreground">Simulation</h2>
                <div className="flex items-center gap-4">
                    <div className="text-2xl font-mono text-primary font-bold">{angle.toFixed(1)}°</div>
                    <button onClick={togglePlay} className="p-2 bg-primary text-primary-foreground rounded-full hover:bg-primary/90">
                        {isPlaying ? <Pause size={20} /> : <Play size={20} />}
                    </button>
                    <div className="w-64">
                        <input
                            type="range"
                            min="0" max="360"
                            value={angle}
                            onChange={(e) => { setIsPlaying(false); setAngle(Number(e.target.value)); }}
                            className="w-full"
                        />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-[400px]">
                {/* Side View (XZ) */}
                <div className="border rounded bg-muted/20 relative flex items-center justify-center overflow-hidden">
                    <span className="absolute top-2 left-2 text-xs font-bold text-muted-foreground">SIDE VIEW (X-Z)</span>

                    {/* Slider (Suwak) */}
                    <motion.div
                        className="absolute w-full h-32 bg-gray-800/80 border-b-4 border-yellow-500 rounded-b flex items-center justify-center text-white text-xs z-10"
                        style={{ top: 0 }}
                        animate={{
                            y: -50 + ((1 - Math.cos(angle * Math.PI / 180)) / 2) * 120
                        }}
                        transition={{ duration: 0 }}
                    >
                        Slider
                    </motion.div>

                    {/* Bed */}
                    <div className="absolute bottom-10 w-full h-4 bg-gray-600"></div>

                    {/* Transfer Bar */}
                    <motion.div
                        className="absolute w-24 h-4 bg-blue-500 rounded shadow-lg flex items-center justify-center text-[10px] text-white"
                        style={{
                            bottom: 60, // Base height
                        }}
                        animate={{
                            x: (getAxisPosition('X') - 0.5) * 200, // -100 to 100 px
                            y: -(getAxisPosition('Z') * 50) // Lift up 50px
                        }}
                        transition={{ duration: 0 }} // Instant update via React state loop
                    >
                        Transfer Bar
                    </motion.div>
                </div>

                {/* Top View (XY) */}
                <div className="border rounded bg-muted/20 relative flex items-center justify-center overflow-hidden">
                    <span className="absolute top-2 left-2 text-xs font-bold text-muted-foreground">TOP VIEW (X-Y)</span>

                    {/* Bed Center Line */}
                    <div className="absolute w-full h-0.5 bg-gray-400 border-dashed border-t"></div>

                    {/* Clamp Left */}
                    <motion.div
                        className="absolute w-24 h-8 bg-green-500/80 border-2 border-green-600 rounded flex items-center justify-center text-[10px] text-white"
                        animate={{
                            x: (getAxisPosition('X') - 0.5) * 200,
                            y: -40 + (getAxisPosition('Y') * 20) // Move from -40 (Open) to -20 (Closed)
                        }}
                        transition={{ duration: 0 }}
                    >
                        Clamp L
                    </motion.div>

                    {/* Clamp Right */}
                    <motion.div
                        className="absolute w-24 h-8 bg-green-500/80 border-2 border-green-600 rounded flex items-center justify-center text-[10px] text-white"
                        animate={{
                            x: (getAxisPosition('X') - 0.5) * 200,
                            y: 40 - (getAxisPosition('Y') * 20)
                        }}
                        transition={{ duration: 0 }}
                    >
                        Clamp R
                    </motion.div>
                </div>
            </div>

            {/* Crank Indicator */}
            <div className="flex justify-center mt-4">
                <div className="relative w-32 h-32 border-4 border-muted rounded-full flex items-center justify-center">
                    <div
                        className="absolute w-1 h-14 bg-destructive origin-bottom top-1/2 left-1/2 -ml-0.5 -mt-14"
                        style={{ transform: `rotate(${angle}deg) translateY(-50%)`, transformOrigin: 'bottom center' }}
                    ></div>
                    <span className="text-xs text-muted-foreground">CRANK</span>
                </div>
            </div>
        </div>
    );
};

// Helper for axis logic
function calculateAxisState(currentAngle: number, phases: AxisPhase[], axisId: string): number {

    let moveUp: AxisPhase | undefined;
    let moveDown: AxisPhase | undefined;

    if (axisId === 'Y') {
        moveUp = phases.find(p => p.name.includes('Close') || p.name.includes('Zamknij'));
        moveDown = phases.find(p => p.name.includes('Open') || p.name.includes('Otwórz'));
    } else if (axisId === 'Z') {
        moveUp = phases.find(p => p.name.includes('Lift') || p.name.includes('Podnoszenie'));
        moveDown = phases.find(p => p.name.includes('Lower') || p.name.includes('Opuszczanie'));
    } else if (axisId === 'X') {
        moveUp = phases.find(p => p.name.includes('Forward') || p.name.includes('Wprzód')); // 0->1
        moveDown = phases.find(p => p.name.includes('Return') || p.name.includes('tyłu'));
    }

    // Calculate progress in moveUp
    if (moveUp && isInWindow(currentAngle, moveUp.startAngle, moveUp.stopAngle)) {
        return getProgress(currentAngle, moveUp.startAngle, moveUp.stopAngle);
    }

    // Calculate progress in moveDown (returns 1 -> 0)
    if (moveDown && isInWindow(currentAngle, moveDown.startAngle, moveDown.stopAngle)) {
        return 1 - getProgress(currentAngle, moveDown.startAngle, moveDown.stopAngle);
    }

    // If not moving, check dwell logic
    if (moveUp && moveDown) {
        if (isInWindow(currentAngle, moveUp.stopAngle, moveDown.startAngle)) return 1;
        if (isInWindow(currentAngle, moveDown.stopAngle, moveUp.startAngle)) return 0;
    }

    return 0;
}

function isInWindow(angle: number, start: number, stop: number) {
    if (stop >= start) return angle >= start && angle <= stop;
    return angle >= start || angle <= stop;
}

function getProgress(angle: number, start: number, stop: number) {
    const window = stop >= start ? stop - start : (360 - start) + stop;
    const pos = stop >= start ? angle - start : (angle >= start ? angle - start : (360 - start) + angle);
    if (window === 0) return 0;
    return Math.min(1, Math.max(0, pos / window));
}
