import React from 'react';
import type { AxisPhase, PressConfig } from '../types';

interface InputPanelProps {
    config: PressConfig;
    phases: AxisPhase[];
    onConfigChange: (config: PressConfig) => void;
    onPhasesChange: (phases: AxisPhase[]) => void;
}

export const InputPanel: React.FC<InputPanelProps> = ({ config, phases, onConfigChange, onPhasesChange }) => {

    const handlePhaseChange = (index: number, field: keyof AxisPhase, value: number) => {
        const newPhases = [...phases];
        newPhases[index] = { ...newPhases[index], [field]: value };
        onPhasesChange(newPhases);
    };

    const handleConfigChange = (field: keyof PressConfig, value: number) => {
        onConfigChange({ ...config, [field]: value });
    };

    return (
        <div className="space-y-6 p-4 bg-card rounded-lg border shadow-sm">
            <div>
                <h2 className="text-lg font-semibold mb-4 text-foreground">Machine Parameters</h2>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="flex flex-col">
                        <label className="text-sm text-muted-foreground mb-1">Target SPM</label>
                        <input
                            type="number"
                            value={config.spm}
                            onChange={(e) => handleConfigChange('spm', Number(e.target.value))}
                            className="px-3 py-2 bg-background border rounded-md text-foreground focus:ring-2 focus:ring-primary outline-none"
                        />
                    </div>
                    <div className="flex flex-col">
                        <label className="text-sm text-muted-foreground mb-1">Machine Max SPM</label>
                        <input
                            type="number"
                            value={config.maxSpm}
                            onChange={(e) => handleConfigChange('maxSpm', Number(e.target.value))}
                            className="px-3 py-2 bg-background border rounded-md text-foreground focus:ring-2 focus:ring-primary outline-none"
                        />
                    </div>
                    <div className="flex flex-col">
                        <label className="text-sm text-muted-foreground mb-1">Slider Stroke (mm)</label>
                        <input
                            type="number"
                            value={config.sliderStroke}
                            onChange={(e) => handleConfigChange('sliderStroke', Number(e.target.value))}
                            className="px-3 py-2 bg-background border rounded-md text-foreground focus:ring-2 focus:ring-primary outline-none"
                        />
                    </div>
                </div>
            </div>

            <div>
                <h2 className="text-lg font-semibold mb-4 text-foreground">Axis Configuration</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-muted text-muted-foreground uppercase">
                            <tr>
                                <th className="px-4 py-3 rounded-tl-lg">Axis Name</th>
                                <th className="px-4 py-3">Start (°)</th>
                                <th className="px-4 py-3">Stop (°)</th>
                                <th className="px-4 py-3">Distance (mm)</th>
                                <th className="px-4 py-3 rounded-tr-lg">Max Vel (m/min)</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {phases.map((phase, idx) => (
                                <tr key={phase.id} className="hover:bg-muted/50 transition-colors">
                                    <td className="px-4 py-3 font-medium text-foreground">{phase.name} <span className="text-xs text-muted-foreground ml-1">({phase.axisId})</span></td>
                                    <td className="px-4 py-3">
                                        <input
                                            type="number"
                                            value={phase.startAngle}
                                            onChange={(e) => handlePhaseChange(idx, 'startAngle', Number(e.target.value))}
                                            className="w-20 px-2 py-1 bg-background border rounded focus:ring-1 focus:ring-primary outline-none"
                                        />
                                    </td>
                                    <td className="px-4 py-3">
                                        <input
                                            type="number"
                                            value={phase.stopAngle}
                                            onChange={(e) => handlePhaseChange(idx, 'stopAngle', Number(e.target.value))}
                                            className="w-20 px-2 py-1 bg-background border rounded focus:ring-1 focus:ring-primary outline-none"
                                        />
                                    </td>
                                    <td className="px-4 py-3">
                                        <input
                                            type="number"
                                            value={phase.distance}
                                            onChange={(e) => handlePhaseChange(idx, 'distance', Number(e.target.value))}
                                            className="w-24 px-2 py-1 bg-background border rounded focus:ring-1 focus:ring-primary outline-none"
                                        />
                                    </td>
                                    <td className="px-4 py-3">
                                        <input
                                            type="number"
                                            value={phase.maxVelocity}
                                            onChange={(e) => handlePhaseChange(idx, 'maxVelocity', Number(e.target.value))}
                                            className="w-24 px-2 py-1 bg-background border rounded focus:ring-1 focus:ring-primary outline-none"
                                        />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};
