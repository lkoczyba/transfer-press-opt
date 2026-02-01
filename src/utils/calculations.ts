import type { AxisPhase, PressConfig, SimulationResult, AxisResult } from '../types';

/**
 * Calculates the window size in degrees, handling wrap-around (e.g. 350 to 10 is 20 degrees).
 */
export function calculateAngleWindow(start: number, stop: number): number {
    if (stop >= start) {
        return stop - start;
    }
    return (360 - start) + stop;
}

/**
 * Calculates the time available for a move at a given SPM.
 * Window (deg) / 360 * (60 / SPM)
 */
export function calculateTimeWindow(windowDegrees: number, spm: number): number {
    if (spm <= 0) return Infinity;
    const cycleTime = 60 / spm; // seconds per stroke
    return (windowDegrees / 360) * cycleTime;
}

/**
 * Calculates velocity in m/min.
 * Distance (mm) / Time (s) * (60 / 1000)
 */
export function calculateVelocity(distanceMm: number, timeSeconds: number): number {
    if (timeSeconds <= 0) return 0;
    // mm/s = distance / time
    // m/min = (mm/s) * 0.001 * 60 = (mm/s) * 0.06
    return (distanceMm / timeSeconds) * 0.06;
}

/**
 * Calculates the Maximum SPM allowed for a specific move given a Max Velocity limit.
 * 
 * V = (D / T) * 0.06
 * T = (W / 360) * (60 / SPM)
 * 
 * V_limit = (D / ((W/360) * (60/SPM))) * 0.06
 * V_limit = (D * SPM * 0.06) / ((W/360) * 60)
 * V_limit = (D * SPM * 0.06) / (W/6)
 * SPM = (V_limit * W/6) / (D * 0.06)
 */
export function calculateMaxSpmForAxis(phase: AxisPhase): number {
    const window = calculateAngleWindow(phase.startAngle, phase.stopAngle);
    if (window <= 0 || phase.distance <= 0) return 999;

    // Inverse of velocity formula
    // MaxVel (m/min)
    // Distance (mm)

    // Time_min (s) = (Distance * 0.06) / MaxVel
    const minTimeForMove = (phase.distance * 0.06) / phase.maxVelocity;

    // Time = (Window/360) * (60/SPM)
    // minTime = (Window/6) / SPM
    // SPM = (Window/6) / minTime

    return (window / 6) / minTimeForMove;
}

export function simulatePress(phases: AxisPhase[], config: PressConfig): SimulationResult {
    let systemMaxSpm = config.maxSpm;
    let limitingAxis = null;

    const results: AxisResult[] = phases.map(phase => {
        const window = calculateAngleWindow(phase.startAngle, phase.stopAngle);
        const time = calculateTimeWindow(window, config.spm);
        const velocity = calculateVelocity(phase.distance, time);
        // Calculate limit
        // We assume the user provided MaxVelocity in the phase input?
        // Or we calculate based on the current SPM and see if it's too fast?

        // Actually, usually we want to find "What is the Max SPM permissible?"
        const allowedSpm = calculateMaxSpmForAxis(phase);

        // Update system limit
        if (allowedSpm < systemMaxSpm) {
            systemMaxSpm = allowedSpm;
            limitingAxis = phase.name;
        }

        return {
            phaseId: phase.id,
            name: phase.name,
            angleWindow: window,
            timeWindow: time,
            avgVelocity: velocity, // m/min
            requiredSpm: allowedSpm,
            isViolation: velocity > phase.maxVelocity
        };
    });

    return {
        axisResults: results,
        systemMaxSpm, // This is the calculated limit
        limitingAxis
    };
}
