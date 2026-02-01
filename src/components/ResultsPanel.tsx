import React from 'react';
import type { SimulationResult, AxisResult } from '../types';
import { cn } from '../lib/utils'; // Keep cn if used, it is used below!

interface ResultsPanelProps {
    simulation: SimulationResult;
}

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ simulation }) => {
    // Removed unused isSafe variable

    return (
        <div className="bg-card rounded-lg border shadow-sm p-4 h-full">
            <h2 className="text-lg font-semibold mb-4 text-foreground flex items-center gap-2">
                Optimizer Results
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-primary/10 p-4 rounded-lg flex flex-col items-center justify-center text-center">
                    <span className="text-sm text-muted-foreground uppercase tracking-wide">Max Possible SPM</span>
                    <span className={cn("text-4xl font-bold mt-1",
                        simulation.systemMaxSpm < 15 ? "text-destructive" : "text-primary"
                    )}>
                        {simulation.systemMaxSpm.toFixed(1)}
                    </span>
                    <span className="text-xs text-muted-foreground mt-2">
                        Limited by: <span className="font-medium text-foreground">{simulation.limitingAxis || "None"}</span>
                    </span>
                </div>
            </div>

            <div className="space-y-4">
                <h3 className="text-sm font-medium text-muted-foreground uppercase">Axis Details</h3>
                <div className="space-y-3">
                    {simulation.axisResults.map((result) => (
                        <ResultItem key={result.phaseId} result={result} />
                    ))}
                </div>
            </div>
        </div>
    );
};

const ResultItem: React.FC<{ result: AxisResult }> = ({ result }) => {
    return (
        <div className={cn("p-3 rounded-md border text-sm flex items-center justify-between",
            result.isViolation ? "bg-destructive/10 border-destructive" : "bg-muted/30 border-border"
        )}>
            <div className="flex flex-col">
                <span className="font-medium">{result.name}</span>
                <span className="text-xs text-muted-foreground">Window: {result.angleWindow.toFixed(1)}°</span>
            </div>

            <div className="text-right flex flex-col items-end">
                <span className={cn("font-bold", result.isViolation ? "text-destructive" : "text-primary")}>
                    Max SPM: {result.requiredSpm.toFixed(1)}
                </span>
                <span className="text-xs text-muted-foreground">Vel: {result.avgVelocity.toFixed(1)} m/min</span>
            </div>
        </div>
    )
}
