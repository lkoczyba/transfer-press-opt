import type { AxisPhase, PressConfig } from './types';

export const DEFAULT_PRESS_CONFIG: PressConfig = {
    spm: 21.0, // From image
    sliderStroke: 800, // Estimation (standard for 2500T)
    maxSpm: 40, // Estimation
};

export const DEFAULT_AXES: AxisPhase[] = [
    {
        id: 'clamp_y',
        axisId: 'Y',
        name: 'Y Close (Zamknij)',
        startAngle: 196.0,
        stopAngle: 260.0,
        distance: 218, // 240 - 22
        maxVelocity: 45, // m/min (guess)
    },
    {
        id: 'lift_z',
        axisId: 'Z',
        name: 'Z Lift (Podnoszenie)',
        startAngle: 247.0,
        stopAngle: 315.0,
        distance: 218, // 288 - 70
        maxVelocity: 45,
    },
    {
        id: 'transfer_x',
        axisId: 'X',
        name: 'X Forward (Wprzód)',
        startAngle: 287.0,
        stopAngle: 38.0,
        distance: 1150,
        maxVelocity: 60, // Fast
    },
    {
        id: 'lower_z',
        axisId: 'Z',
        name: 'Z Lower (Opuszczanie)',
        startAngle: 359.0,
        stopAngle: 75.0,
        distance: 218,
        maxVelocity: 45,
    },
    {
        id: 'open_y',
        axisId: 'Y',
        name: 'Y Open (Otwórz)',
        startAngle: 55.0,
        stopAngle: 118.0,
        distance: 218,
        maxVelocity: 45,
    },
    {
        id: 'return_x',
        axisId: 'X',
        name: 'X Return (Do tyłu)',
        startAngle: 98.0,
        stopAngle: 210.0,
        distance: 1150,
        maxVelocity: 60,
    },
];
