import { useState, useMemo, useEffect } from 'react';
import { Play, Pause, RotateCcw, FastForward, Maximize, Minimize, CheckCircle2, AlertCircle, Clock, Check, BrainCircuit } from 'lucide-react';
import ReactFlow, { Background, Controls, MarkerType } from 'reactflow';
import type { Node, Edge } from 'reactflow';
import 'reactflow/dist/style.css';

import { DEMO_SCENARIOS } from '../features/demo/scenarios';
import { useDemoSimulation, WORKFLOW_STEPS } from '../features/demo/useDemoSimulation';

const WorkflowNode = ({ data }: any) => {
  const getStatusColors = () => {
    switch (data.status) {
      case 'Running': return 'border-blue-500 bg-blue-500/10 text-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]';
      case 'Completed': return 'border-green-500 bg-green-500/10 text-green-500';
      case 'Failed': return 'border-red-500 bg-red-500/10 text-red-500';
      default: return 'border-slate-700 bg-slate-800 text-slate-400';
    }
  };

  return (
    <div className={`px-4 py-3 rounded-lg border-2 ${getStatusColors()} flex flex-col items-center justify-center min-w-[150px] transition-all duration-300 bg-background/95 backdrop-blur-sm`}>
      <div className="font-semibold text-sm">{data.label}</div>
      <div className="text-xs opacity-80 mt-1 uppercase tracking-wider">{data.status}</div>
    </div>
  );
};

const nodeTypes = { custom: WorkflowNode };

export default function DemoMode() {
  const [selectedScenarioId, setSelectedScenarioId] = useState(DEMO_SCENARIOS[0].id);
  const scenario = useMemo(() => DEMO_SCENARIOS.find(s => s.id === selectedScenarioId)!, [selectedScenarioId]);
  
  const [isFullscreen, setIsFullscreen] = useState(false);
  
  const simulation = useDemoSimulation(scenario);
  
  // React Flow state mapped from simulation
  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);

  useEffect(() => {
    const newNodes: Node[] = [];
    const newEdges: Edge[] = [];
    const edgeOpts = { type: 'smoothstep', animated: true, markerEnd: { type: MarkerType.ArrowClosed, color: '#3b82f6' }, style: { stroke: '#3b82f6', strokeWidth: 2 } };

    let yOffset = 50;
    WORKFLOW_STEPS.forEach((stepName, i) => {
      const isDone = simulation.currentStepIndex > i;
      const isCurrent = simulation.currentStepIndex === i;
      const status = isDone ? 'Completed' : isCurrent ? 'Running' : 'Waiting';
      
      newNodes.push({
        id: `node-${i}`,
        type: 'custom',
        position: { x: 300, y: yOffset },
        data: { label: stepName, status }
      });
      
      if (i > 0) {
        newEdges.push({
          id: `edge-${i}`,
          source: `node-${i-1}`,
          target: `node-${i}`,
          ...edgeOpts,
          animated: isCurrent || isDone,
          style: { stroke: isDone ? '#22c55e' : isCurrent ? '#3b82f6' : '#475569', strokeWidth: 2 },
          markerEnd: { type: MarkerType.ArrowClosed, color: isDone ? '#22c55e' : isCurrent ? '#3b82f6' : '#475569' }
        });
      }
      yOffset += 100;
    });

    setNodes(newNodes);
    setEdges(newEdges);
  }, [simulation.currentStepIndex]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
        setIsFullscreen(false);
      }
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  return (
    <div className={`flex flex-col w-full animate-in fade-in duration-500 ${isFullscreen ? 'fixed inset-0 z-50 bg-background p-6' : 'h-[calc(100vh-8rem)]'}`}>
      {/* Header Controls */}
      <div className="flex items-center justify-between bg-card p-4 rounded-xl border shadow-sm shrink-0 mb-4">
        <div className="flex items-center gap-6">
          <div>
            <h1 className="text-2xl font-black bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">Presentation Demo Mode</h1>
            <p className="text-sm text-muted-foreground mt-1">Live CampusFlow AI Execution Simulation</p>
          </div>
          
          <div className="h-10 w-px bg-border mx-2"></div>
          
          <select 
            className="bg-secondary/50 border rounded-lg px-4 py-2 text-sm font-medium focus:ring-2 focus:ring-blue-500 outline-none"
            value={selectedScenarioId}
            onChange={(e) => setSelectedScenarioId(e.target.value)}
            disabled={simulation.state !== 'idle'}
          >
            {DEMO_SCENARIOS.map(s => (
              <option key={s.id} value={s.id}>{s.title}</option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center bg-secondary/50 rounded-lg p-1 border">
            {[0.5, 1, 2].map(s => (
              <button 
                key={s}
                onClick={() => simulation.setSpeed(s)}
                className={`px-3 py-1 text-xs font-bold rounded-md transition-colors ${simulation.speed === s ? 'bg-blue-600 text-white' : 'hover:bg-muted text-muted-foreground'}`}
              >
                {s}x
              </button>
            ))}
          </div>

          <button onClick={simulation.reset} className="p-2 hover:bg-muted rounded-lg transition-colors border" title="Reset">
            <RotateCcw className="w-5 h-5" />
          </button>
          
          {simulation.state === 'running' ? (
            <button onClick={simulation.pause} className="flex items-center gap-2 px-5 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-lg font-bold shadow-md transition-colors">
              <Pause className="w-5 h-5" /> Pause
            </button>
          ) : (
            <button onClick={simulation.play} disabled={simulation.state === 'completed'} className="flex items-center gap-2 px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold shadow-md transition-colors disabled:opacity-50">
              <Play className="w-5 h-5" /> {simulation.state === 'idle' ? 'Start Demo' : 'Resume'}
            </button>
          )}

          <button onClick={simulation.stepForward} disabled={simulation.state === 'completed'} className="p-2 hover:bg-muted rounded-lg transition-colors border" title="Step Forward">
            <FastForward className="w-5 h-5" />
          </button>

          <button onClick={toggleFullscreen} className="p-2 hover:bg-muted rounded-lg transition-colors border ml-2">
            {isFullscreen ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex flex-col xl:flex-row gap-4 flex-1 min-h-0 relative">
        
        {/* React Flow Visualization */}
        <div className="flex-1 bg-card rounded-xl border shadow-sm overflow-hidden relative">
          <ReactFlow nodes={nodes} edges={edges} nodeTypes={nodeTypes} fitView>
            <Background color="#334155" gap={16} />
            <Controls />
          </ReactFlow>
        </div>

        {/* Right Panel: Timelines & Insights */}
        <div className="w-full xl:w-[450px] flex flex-col gap-4 shrink-0 overflow-y-auto custom-scrollbar">
          
          {/* Live KPI Dashboard */}
          <div className="bg-card rounded-xl border shadow-sm p-4">
            <h3 className="font-bold text-sm text-muted-foreground uppercase tracking-wider mb-4 border-b pb-2">Live System KPIs</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-secondary/30 rounded-lg border">
                <div className="text-xs text-muted-foreground">Active Incidents</div>
                <div className="text-2xl font-black text-amber-500 transition-all">{simulation.kpis.activeIncidents}</div>
              </div>
              <div className="p-3 bg-secondary/30 rounded-lg border">
                <div className="text-xs text-muted-foreground">Available Faculty</div>
                <div className="text-2xl font-black text-blue-500 transition-all">{simulation.kpis.availableFaculty}</div>
              </div>
              <div className="p-3 bg-secondary/30 rounded-lg border">
                <div className="text-xs text-muted-foreground">Available Rooms</div>
                <div className="text-2xl font-black text-indigo-500 transition-all">{simulation.kpis.availableRooms}</div>
              </div>
              <div className="p-3 bg-secondary/30 rounded-lg border">
                <div className="text-xs text-muted-foreground">Notifications Sent</div>
                <div className="text-2xl font-black text-green-500 transition-all">{simulation.kpis.notifications}</div>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="bg-card rounded-xl border shadow-sm p-4 flex-1 flex flex-col min-h-[250px]">
            <h3 className="font-bold text-sm text-muted-foreground uppercase tracking-wider mb-4 border-b pb-2 sticky top-0 bg-card z-10">Execution Timeline</h3>
            <div className="space-y-4 overflow-y-auto">
              {simulation.timeline.length === 0 && (
                <div className="text-muted-foreground text-sm py-8 text-center opacity-50 font-medium">Press Start to begin simulation</div>
              )}
              {simulation.timeline.map((ev, i) => (
                <div key={i} className="flex gap-3 text-sm animate-in slide-in-from-right-4 duration-300">
                  <div className="mt-1"><CheckCircle2 className="w-4 h-4 text-green-500" /></div>
                  <div>
                    <div className="text-muted-foreground text-xs">{ev.time}</div>
                    <div className="font-semibold text-slate-200">{ev.message}</div>
                  </div>
                </div>
              ))}
              {simulation.state === 'running' && (
                <div className="flex gap-3 text-sm animate-pulse opacity-70">
                  <div className="mt-1"><Clock className="w-4 h-4 text-blue-500" /></div>
                  <div>
                    <div className="text-muted-foreground text-xs">Processing...</div>
                    <div className="font-semibold text-blue-400">AI Agents active</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Success Overlay */}
        {simulation.state === 'completed' && (
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm z-20 flex items-center justify-center p-6 animate-in fade-in zoom-in-95 duration-500">
            <div className="max-w-4xl w-full bg-card border-2 border-green-500/30 rounded-2xl shadow-[0_0_50px_rgba(34,197,94,0.1)] p-8 overflow-y-auto max-h-full">
              
              <div className="flex items-center justify-between mb-8 pb-6 border-b border-green-500/20">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-green-500/20 rounded-full text-green-500">
                    <Check className="w-10 h-10" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-black text-green-400">Campus Recovered Successfully</h2>
                    <p className="text-muted-foreground mt-1 text-lg">AI Workflow executed with zero errors.</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-muted-foreground uppercase tracking-wider font-bold">Recovery Time</div>
                  <div className="text-3xl font-black text-slate-100">{scenario.recoveryDetails.time}</div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Left side: AI Reasoning */}
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center gap-2 mb-3 text-blue-400">
                      <BrainCircuit className="w-5 h-5" />
                      <h3 className="text-lg font-bold uppercase tracking-wider">Gemini AI Reasoning</h3>
                    </div>
                    <p className="text-sm text-muted-foreground bg-secondary/50 p-4 rounded-lg border border-blue-500/20 leading-relaxed">
                      {scenario.aiExplanation.summary}
                    </p>
                  </div>

                  <div className="bg-secondary/30 p-5 rounded-xl border space-y-4">
                    <h4 className="font-bold text-sm text-muted-foreground">WHY THIS PLAN? ({scenario.aiExplanation.selectedPlan})</h4>
                    <ul className="space-y-2">
                      {scenario.aiExplanation.advantages.map((adv, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                          <span>{adv}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-3 mt-3 border-t border-border/50">
                      <h4 className="font-bold text-xs text-muted-foreground mb-2">TRADEOFFS</h4>
                      <ul className="space-y-1">
                        {scenario.aiExplanation.tradeoffs.map((td, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <AlertCircle className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                            <span>{td}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Right side: Execution Results */}
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-secondary/30 rounded-xl border">
                      <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1 font-bold">Assigned Faculty</div>
                      <div className="text-lg font-bold text-blue-400">{scenario.recoveryDetails.faculty}</div>
                    </div>
                    <div className="p-4 bg-secondary/30 rounded-xl border">
                      <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1 font-bold">Allocated Room</div>
                      <div className="text-lg font-bold text-indigo-400">{scenario.recoveryDetails.room}</div>
                    </div>
                    <div className="p-4 bg-secondary/30 rounded-xl border">
                      <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1 font-bold">Affected Resource</div>
                      <div className="text-lg font-bold text-red-400">{scenario.affectedResource}</div>
                    </div>
                    <div className="p-4 bg-green-500/10 rounded-xl border border-green-500/20">
                      <div className="text-xs text-green-500/80 uppercase tracking-wider mb-1 font-bold">AI Confidence</div>
                      <div className="text-2xl font-black text-green-500">{scenario.aiExplanation.confidence}%</div>
                    </div>
                  </div>
                  
                  <div className="flex justify-end pt-4">
                     <button onClick={simulation.reset} className="flex items-center gap-2 px-6 py-3 bg-slate-100 hover:bg-white text-slate-900 rounded-xl font-bold shadow-md transition-colors">
                        <RotateCcw className="w-5 h-5" /> Restart Demo
                     </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
