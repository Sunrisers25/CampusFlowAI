import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ReactFlow, { Background, Controls, MarkerType } from 'reactflow';
import type { Edge, Node } from 'reactflow';
import 'reactflow/dist/style.css';
import { Play, ArrowLeft, Loader2, AlertCircle, Clock, CheckCircle2, User, MapPin } from 'lucide-react';
import { apiClient } from '../services/apiClient';

// Custom Node Components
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
    <div className={`px-4 py-3 rounded-lg border-2 ${getStatusColors()} flex flex-col items-center justify-center min-w-[150px] transition-all duration-300`}>
      <div className="font-semibold text-sm">{data.label}</div>
      <div className="text-xs opacity-80 mt-1 uppercase tracking-wider">{data.status}</div>
    </div>
  );
};

const nodeTypes = { custom: WorkflowNode };

export default function WorkflowVisualization() {
  const { incidentId } = useParams();
  const navigate = useNavigate();
  
  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  
  const [isExecuting, setIsExecuting] = useState(false);
  const [hasExecuted, setHasExecuted] = useState(false);
  const [executionResult, setExecutionResult] = useState<any>(null);

  // Simulation State
  const [simulationIndex, setSimulationIndex] = useState(-1);
  const [timelineEvents, setTimelineEvents] = useState<{time: string, msg: string, type: string}[]>([]);
  
  // Replay Logic
  useEffect(() => {
    if (hasExecuted && executionResult) {
      const { previous_plan, current_active_plan } = executionResult;
      
      const isReplanned = previous_plan && previous_plan.length > 0;
      
      // Step 1: Define all possible steps
      let steps: { label: string; status: string; id: string }[] = [];
      
      if (isReplanned) {
        // Replanning path
        steps = [
          ...previous_plan.map((p: string, i: number) => ({ id: `old-${i}`, label: p, status: 'Completed' })),
          { id: 'fail-node', label: 'Faculty Agent (Simulated)', status: 'Failed' },
          { id: 'replan-node', label: 'AI Replanning', status: 'Running' },
          ...current_active_plan.map((p: string, i: number) => ({ id: `new-${i}`, label: p, status: 'Completed' }))
        ];
      } else {
        // Normal path
        steps = current_active_plan.map((p: string, i: number) => ({ id: `norm-${i}`, label: p, status: 'Completed' }));
        if (steps.length === 0) {
           // Fallback
           steps = [
             { id: '1', label: 'Coordinator', status: 'Completed' },
             { id: '2', label: 'Schedule Agent', status: 'Completed' },
             { id: '3', label: 'Faculty Agent', status: 'Completed' },
             { id: '4', label: 'Resource Agent', status: 'Completed' },
             { id: '5', label: 'Recovery Agent', status: 'Completed' }
           ];
        }
      }

      // Step 2: Animate them over time
      let currIdx = 0;
      setSimulationIndex(0);
      setTimelineEvents([{ time: new Date().toLocaleTimeString(), msg: 'Workflow Started', type: 'info' }]);

      const interval = setInterval(() => {
        if (currIdx >= steps.length) {
          clearInterval(interval);
          setSimulationIndex(steps.length);
          setTimelineEvents(prev => [...prev, { time: new Date().toLocaleTimeString(), msg: 'Workflow Execution Finalized', type: 'success' }]);
          return;
        }

        const step = steps[currIdx];
        setTimelineEvents(prev => [...prev, { 
          time: new Date().toLocaleTimeString(), 
          msg: `${step.label} marked as ${step.status}`, 
          type: step.status === 'Failed' ? 'error' : 'success' 
        }]);

        currIdx++;
        setSimulationIndex(currIdx);
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [hasExecuted, executionResult]);

  // Sync ReactFlow Nodes with Simulation
  useEffect(() => {
    if (!executionResult) return;
    const { previous_plan, current_active_plan } = executionResult;
    const isReplanned = previous_plan && previous_plan.length > 0;

    let newNodes: Node[] = [];
    let newEdges: Edge[] = [];
    const edgeOpts = { type: 'smoothstep', animated: true, markerEnd: { type: MarkerType.ArrowClosed, color: '#3b82f6' }, style: { stroke: '#3b82f6', strokeWidth: 2 } };

    if (isReplanned) {
      let yOffset = 50;
      // Previous Plan Nodes
      previous_plan.forEach((p: string, i: number) => {
        const isDone = simulationIndex > i;
        const isCurrent = simulationIndex === i;
        newNodes.push({
          id: `old-${i}`, type: 'custom', position: { x: 250, y: yOffset },
          data: { label: p, status: isDone ? 'Completed' : isCurrent ? 'Running' : 'Waiting' }
        });
        if (i > 0) newEdges.push({ id: `e-old-${i}`, source: `old-${i-1}`, target: `old-${i}`, ...edgeOpts });
        yOffset += 100;
      });

      const failIdx = previous_plan.length;
      const replanIdx = failIdx + 1;

      // Fail Node
      newNodes.push({
        id: 'fail-node', type: 'custom', position: { x: 250, y: yOffset },
        data: { label: 'Failed Task', status: simulationIndex > failIdx ? 'Failed' : simulationIndex === failIdx ? 'Running' : 'Waiting' }
      });
      if (previous_plan.length > 0) {
        newEdges.push({ id: `e-fail`, source: `old-${previous_plan.length - 1}`, target: 'fail-node', ...edgeOpts, style: { stroke: '#ef4444', strokeWidth: 2 }, markerEnd: { type: MarkerType.ArrowClosed, color: '#ef4444' } });
      }

      // Replanning Node
      newNodes.push({
        id: 'replan-node', type: 'custom', position: { x: 500, y: yOffset },
        data: { label: 'AI Replanning', status: simulationIndex > replanIdx ? 'Completed' : simulationIndex === replanIdx ? 'Running' : 'Waiting' }
      });
      newEdges.push({ id: `e-replan`, source: 'fail-node', target: 'replan-node', ...edgeOpts, style: { stroke: '#f59e0b', strokeWidth: 2, strokeDasharray: '5 5' }, markerEnd: { type: MarkerType.ArrowClosed, color: '#f59e0b' } });
      
      // New Plan Nodes
      yOffset += 100;
      current_active_plan.forEach((p: string, i: number) => {
        const absIdx = replanIdx + 1 + i;
        const isDone = simulationIndex > absIdx;
        const isCurrent = simulationIndex === absIdx;
        newNodes.push({
          id: `new-${i}`, type: 'custom', position: { x: 500, y: yOffset },
          data: { label: p, status: isDone ? 'Completed' : isCurrent ? 'Running' : 'Waiting' }
        });
        if (i === 0) newEdges.push({ id: `e-new-start`, source: 'replan-node', target: `new-0`, ...edgeOpts });
        else newEdges.push({ id: `e-new-${i}`, source: `new-${i-1}`, target: `new-${i}`, ...edgeOpts });
        yOffset += 100;
      });

    } else {
      // Normal Linear Flow
      let yOffset = 50;
      const basePlan = current_active_plan.length > 0 ? current_active_plan : ['Coordinator', 'Schedule Agent', 'Faculty Agent', 'Resource Agent', 'Recovery Agent'];
      
      basePlan.forEach((p: string, i: number) => {
        const isDone = simulationIndex > i;
        const isCurrent = simulationIndex === i;
        newNodes.push({
          id: `norm-${i}`, type: 'custom', position: { x: 400, y: yOffset },
          data: { label: p, status: isDone ? 'Completed' : isCurrent ? 'Running' : 'Waiting' }
        });
        if (i > 0) newEdges.push({ id: `e-norm-${i}`, source: `norm-${i-1}`, target: `norm-${i}`, ...edgeOpts });
        yOffset += 100;
      });
    }

    setNodes(newNodes);
    setEdges(newEdges);
  }, [simulationIndex, executionResult]);


  // Initialize empty nodes
  useEffect(() => {
    if (!hasExecuted) {
      setNodes([
        { id: '1', type: 'custom', position: { x: 400, y: 100 }, data: { label: 'Incident Created', status: 'Completed' } },
        { id: '2', type: 'custom', position: { x: 400, y: 200 }, data: { label: 'Workflow Engine', status: 'Waiting' } }
      ]);
      setEdges([{ id: 'e1-2', source: '1', target: '2', type: 'smoothstep', animated: false }]);
    }
  }, [hasExecuted]);


  const startExecution = async () => {
    try {
      setIsExecuting(true);
      setTimelineEvents([]);
      setSimulationIndex(-1);
      
      const response = await apiClient.post(`/workflows/${incidentId}/execute`);
      
      setExecutionResult(response.data.data);
      setHasExecuted(true);
    } catch (error) {
      console.error(error);
    } finally {
      setIsExecuting(false);
    }
  };

  const recoveryPlan = executionResult?.recovery_plans?.[0] || null;

  return (
    <div className="w-full h-[calc(100vh-8rem)] flex flex-col space-y-4 animate-in fade-in duration-500">
      {/* Top Header */}
      <div className="flex items-center justify-between bg-card p-4 rounded-xl border shadow-sm shrink-0">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/incidents')} className="p-2 hover:bg-muted rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5 text-muted-foreground" />
          </button>
          <div>
            <h2 className="text-xl font-bold">Workflow Execution: {incidentId}</h2>
            <div className="flex items-center gap-3 text-sm text-muted-foreground mt-1">
              <span className="flex items-center gap-1"><Clock className="w-4 h-4"/> {executionResult ? `${executionResult.execution_time_seconds}s` : '0.00s'}</span>
              <span>•</span>
              <span className="font-medium text-blue-400">{executionResult ? 'Completed' : isExecuting ? 'Processing in Backend...' : 'Ready'}</span>
            </div>
          </div>
        </div>
        <button
          onClick={startExecution}
          disabled={isExecuting || hasExecuted}
          className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium shadow-md transition-colors disabled:opacity-50"
        >
          {isExecuting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Play className="w-5 h-5" />}
          {isExecuting ? 'Executing...' : hasExecuted ? 'Execution Finished' : 'Start Workflow'}
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-4 flex-1 min-h-0">
        
        {/* React Flow Canvas */}
        <div className="flex-1 bg-card rounded-xl border shadow-sm overflow-hidden relative">
          <ReactFlow 
            nodes={nodes} 
            edges={edges} 
            nodeTypes={nodeTypes}
            fitView 
            attributionPosition="bottom-left"
          >
            <Background color="#334155" gap={16} />
            <Controls />
          </ReactFlow>
        </div>

        {/* Right Panel - Timeline */}
        <div className="w-full lg:w-[350px] flex flex-col gap-4 shrink-0">
          <div className="bg-card rounded-xl border shadow-sm p-4 flex-1 overflow-y-auto custom-scrollbar flex flex-col">
            <h3 className="font-bold border-b pb-3 mb-4 sticky top-0 bg-card z-10">Execution Timeline</h3>
            <div className="space-y-4 flex-1">
              {timelineEvents.length === 0 && !isExecuting && (
                <div className="text-center text-muted-foreground text-sm py-10 opacity-60">Click 'Start Workflow' to begin execution trace.</div>
              )}
              {isExecuting && (
                <div className="flex items-center gap-3 text-sm text-blue-400">
                  <Loader2 className="w-4 h-4 animate-spin" /> Running backend logic...
                </div>
              )}
              {timelineEvents.map((ev, i) => (
                <div key={i} className="flex gap-3 text-sm animate-in slide-in-from-right-4 duration-300">
                  <div className="mt-1">
                    {ev.type === 'success' ? <CheckCircle2 className="w-4 h-4 text-green-500" /> :
                     ev.type === 'error' ? <AlertCircle className="w-4 h-4 text-red-500" /> :
                     <div className="w-2 h-2 rounded-full bg-blue-500 m-1" />}
                  </div>
                  <div>
                    <div className="text-muted-foreground text-xs">{ev.time}</div>
                    <div className="font-medium text-slate-200">{ev.msg}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Panel - Recovery Summary */}
      <div className="bg-card rounded-xl border shadow-sm p-5 shrink-0 flex flex-col justify-center">
        <h3 className="font-bold border-b pb-2 mb-4">Recovery Summary</h3>
        {recoveryPlan ? (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="space-y-1">
              <span className="text-xs text-muted-foreground uppercase tracking-wider">Suggested Faculty</span>
              <div className="flex items-center gap-2 font-semibold text-blue-400">
                <User className="w-4 h-4" /> {recoveryPlan.replacement_faculty || 'None'}
              </div>
            </div>
            <div className="space-y-1">
              <span className="text-xs text-muted-foreground uppercase tracking-wider">Suggested Room</span>
              <div className="flex items-center gap-2 font-semibold text-indigo-400">
                <MapPin className="w-4 h-4" /> {recoveryPlan.replacement_room || 'None'}
              </div>
            </div>
            <div className="space-y-1">
              <span className="text-xs text-muted-foreground uppercase tracking-wider">AI Confidence</span>
              <div className="flex items-center gap-2">
                <div className="font-black text-lg text-green-500">{recoveryPlan.score || 0}%</div>
              </div>
            </div>
            <div className="space-y-1">
              <span className="text-xs text-muted-foreground uppercase tracking-wider">Status</span>
              <div>
                <span className="px-2 py-1 bg-green-500/10 text-green-500 border border-green-500/20 rounded-md text-xs font-semibold">Generated</span>
              </div>
            </div>
          </div>
        ) : hasExecuted ? (
          <div className="text-muted-foreground text-sm">No specific recovery plan was generated for this workflow.</div>
        ) : (
          <div className="text-muted-foreground text-sm opacity-50">Execute the workflow to generate a recovery summary.</div>
        )}
      </div>

    </div>
  );
}
