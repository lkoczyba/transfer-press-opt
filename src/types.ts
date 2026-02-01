export type AxisId = 'X' | 'Y' | 'Z' | 'W' | 'U';

export interface AxisPhase {
    id: string; // unique id for list
    axisId: AxisId;
    name: string; // e.g., "Clamp", "Lift", "Transfer"
    startAngle: number; // 0-360
    stopAngle: number; // 0-360 (can wrap)
    distance: number; // mm
    maxVelocity: number; // m/min (User interface often uses m/min or mm/s)
}

export interface PressConfig {
    spm: number; // Strokes per minute
    sliderStroke: number; // mm
    maxSpm: number; // Machine limit
}

export interface SimulationResult {
    axisResults: AxisResult[];
    systemMaxSpm: number;
    limitingAxis: string | null;
}

export interface AxisResult {
    phaseId: string;
    name: string;
    angleWindow: number; // degrees
    timeWindow: number; // seconds
    avgVelocity: number; // m/min
    requiredSpm: number; // Max SPM this axis allows
    isViolation: boolean; // if required > maxVelocity at current SPM
}
