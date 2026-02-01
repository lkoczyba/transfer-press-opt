import { useState, useEffect } from 'react';
import { DEFAULT_AXES, DEFAULT_PRESS_CONFIG } from './constants';
import type { AxisPhase, PressConfig, SimulationResult } from './types';
import { simulatePress } from './utils/calculations';
import { InputPanel } from './components/InputPanel';
import { ResultsPanel } from './components/ResultsPanel';
import { PressVisualizer } from './components/PressVisualizer';
import { Settings } from 'lucide-react';

function App() {
  const [phases, setPhases] = useState<AxisPhase[]>(DEFAULT_AXES);
  const [config, setConfig] = useState<PressConfig>(DEFAULT_PRESS_CONFIG);
  const [simulation, setSimulation] = useState<SimulationResult>(() => simulatePress(DEFAULT_AXES, DEFAULT_PRESS_CONFIG));

  useEffect(() => {
    const result = simulatePress(phases, config);
    setSimulation(result);
  }, [phases, config]);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans p-4 md:p-8">
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
            Transfer Press Optimizer
          </h1>
          <p className="text-muted-foreground">Schuler 2500T - Motion & SPM Analysis</p>
        </div>
        <div className="flex gap-2 text-muted-foreground text-sm">
          <span className="flex items-center gap-1"><Settings size={16} /> v1.0.0</span>
        </div>
      </header>

      <main className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Left Column: Visualization & Results (Top priority to see) */}
        <div className="xl:col-span-7 flex flex-col gap-6">
          <PressVisualizer phases={phases} spm={config.spm} />
          <ResultsPanel simulation={simulation} />
        </div>

        {/* Right Column: Inputs */}
        <div className="xl:col-span-5">
          <div className="sticky top-6">
            <InputPanel
              config={config}
              phases={phases}
              onConfigChange={setConfig}
              onPhasesChange={setPhases}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
