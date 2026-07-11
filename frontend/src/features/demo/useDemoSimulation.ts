import { useState, useEffect, useCallback, useRef } from 'react';
import type { DemoScenario } from './scenarios';

export type DemoState = 'idle' | 'running' | 'paused' | 'completed';

export interface TimelineEvent {
  time: string;
  message: string;
}

export const WORKFLOW_STEPS = [
  "Incident Created",
  "Coordinator Started",
  "Schedule Analysis Complete",
  "Replacement Faculty Selected",
  "Resource Allocation Complete",
  "Recovery Plan Generated",
  "Notifications Sent",
  "Analytics Complete"
];

export function useDemoSimulation(scenario: DemoScenario) {
  const [state, setState] = useState<DemoState>('idle');
  const [currentStepIndex, setCurrentStepIndex] = useState(-1);
  const [speed, setSpeed] = useState<number>(1);
  const [timeline, setTimeline] = useState<TimelineEvent[]>([]);
  
  // Dynamic KPIs that update as simulation progresses
  const [kpis, setKpis] = useState(scenario.baseKPIs);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Initialize/Reset
  const reset = useCallback(() => {
    setState('idle');
    setCurrentStepIndex(-1);
    setTimeline([]);
    setKpis(scenario.baseKPIs);
    if (timerRef.current) clearTimeout(timerRef.current);
  }, [scenario]);

  // When scenario changes, reset
  useEffect(() => {
    reset();
  }, [scenario, reset]);

  // Simulation Loop
  useEffect(() => {
    if (state === 'running') {
      if (currentStepIndex >= WORKFLOW_STEPS.length - 1) {
        setState('completed');
        return;
      }

      // Base delay is 1500ms, modified by speed multiplier
      const delay = 1500 / speed;
      
      timerRef.current = setTimeout(() => {
        const nextIndex = currentStepIndex + 1;
        setCurrentStepIndex(nextIndex);
        
        const now = new Date();
        const timeStr = now.toLocaleTimeString([], { hour12: false });
        
        setTimeline(prev => [...prev, { time: timeStr, message: WORKFLOW_STEPS[nextIndex] }]);

        // Update KPIs based on steps to create a live feel
        if (nextIndex === 0) { // Incident Created
          setKpis(k => ({ ...k, activeIncidents: k.activeIncidents + 1 }));
        }
        if (nextIndex === 3) { // Faculty Selected
          setKpis(k => ({ ...k, availableFaculty: k.availableFaculty - 1 }));
        }
        if (nextIndex === 4) { // Resource Allocated
          setKpis(k => ({ ...k, availableRooms: k.availableRooms - 1 }));
        }
        if (nextIndex === 5) { // Plan Generated
          setKpis(k => ({ ...k, recoveryPlans: k.recoveryPlans + 1 }));
        }
        if (nextIndex === 6) { // Notifications Sent
          setKpis(k => ({ ...k, notifications: k.notifications + 4 }));
        }

      }, delay);
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [state, currentStepIndex, speed]);

  const play = () => setState('running');
  const pause = () => setState('paused');
  const stepForward = () => {
    if (currentStepIndex < WORKFLOW_STEPS.length - 1) {
      setState('paused');
      const nextIndex = currentStepIndex + 1;
      setCurrentStepIndex(nextIndex);
      
      const now = new Date();
      const timeStr = now.toLocaleTimeString([], { hour12: false });
      setTimeline(prev => [...prev, { time: timeStr, message: WORKFLOW_STEPS[nextIndex] }]);
    } else {
      setState('completed');
    }
  };

  return {
    state,
    currentStepIndex,
    speed,
    timeline,
    kpis,
    play,
    pause,
    reset,
    stepForward,
    setSpeed
  };
}
