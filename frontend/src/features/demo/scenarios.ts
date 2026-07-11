export interface DemoScenario {
  id: string;
  title: string;
  description: string;
  incidentType: string;
  affectedResource: string;
  baseKPIs: {
    activeIncidents: number;
    availableFaculty: number;
    availableRooms: number;
    recoveryPlans: number;
    notifications: number;
  };
  aiExplanation: {
    selectedPlan: string;
    advantages: string[];
    tradeoffs: string[];
    confidence: number;
    summary: string;
  };
  recoveryDetails: {
    faculty: string;
    room: string;
    time: string;
  };
}

export const DEMO_SCENARIOS: DemoScenario[] = [
  {
    id: "faculty_absence",
    title: "Faculty Absence",
    description: "A sudden faculty absence requires immediate reassignment and notification.",
    incidentType: "Faculty Absence",
    affectedResource: "Dr. Smith",
    baseKPIs: { activeIncidents: 3, availableFaculty: 42, availableRooms: 15, recoveryPlans: 12, notifications: 450 },
    aiExplanation: {
      selectedPlan: "Plan A",
      advantages: [
        "Qualified faculty match found",
        "Available immediately during the exact timeslot",
        "Lowest disruption to other classes"
      ],
      tradeoffs: ["Requires utilizing backup faculty pool for the day"],
      confidence: 96,
      summary: "Incident resolved by reassigning the class to an available backup faculty member with matching expertise."
    },
    recoveryDetails: {
      faculty: "Dr. Kumar",
      room: "Lab-4",
      time: "1m 12s"
    }
  },
  {
    id: "room_unavailable",
    title: "Classroom Unavailable",
    description: "A classroom is suddenly closed due to maintenance, requiring spatial relocation.",
    incidentType: "Room Closure",
    affectedResource: "Room 402",
    baseKPIs: { activeIncidents: 1, availableFaculty: 45, availableRooms: 12, recoveryPlans: 5, notifications: 120 },
    aiExplanation: {
      selectedPlan: "Plan B",
      advantages: [
        "Alternative room in same building",
        "Has required projector equipment",
        "No timetable conflict for students"
      ],
      tradeoffs: ["Room capacity is slightly smaller (45 vs 50)"],
      confidence: 92,
      summary: "Incident resolved by allocating an alternative room in the same building with identical equipment."
    },
    recoveryDetails: {
      faculty: "Prof. Davis",
      room: "Room 410",
      time: "0m 45s"
    }
  },
  {
    id: "lab_failure",
    title: "Laboratory Equipment Failure",
    description: "Critical equipment failure in AI Lab requires relocating a practical session.",
    incidentType: "Equipment Failure",
    affectedResource: "AI Lab 1",
    baseKPIs: { activeIncidents: 5, availableFaculty: 38, availableRooms: 8, recoveryPlans: 24, notifications: 890 },
    aiExplanation: {
      selectedPlan: "Plan A",
      advantages: [
        "Specialized AI hardware available",
        "Adjacent to original lab",
        "Maintains original schedule"
      ],
      tradeoffs: ["Requires software environment synchronization"],
      confidence: 88,
      summary: "Incident resolved by shifting the practical session to the secondary computing facility."
    },
    recoveryDetails: {
      faculty: "Dr. Alan",
      room: "AI Lab 2",
      time: "2m 05s"
    }
  }
];
