import {
  CarFront,
  Eye,
  FireExtinguisher,
  Flame,
  Footprints,
  HeartPulse,
  PersonStanding,
  Phone,
  Shield,
  Siren,
  TriangleAlert,
  User,
  Wind,
  type LucideIcon,
} from "lucide-react";

export type EmergencyType = "fire" | "accident" | "other";

export interface ProtocolStep {
  text: string;
  icon: LucideIcon;
}

export interface Emergency {
  type: EmergencyType;
  /** Label on the home screen card */
  label: string;
  /** Short description on the home screen card */
  cardDescription: string;
  /** Title of the detail screen header */
  screenTitle: string;
  /** Large question on the detail screen */
  question: string;
  subtitle?: string;
  icon: LucideIcon;
  protocolTitle: string;
  protocol: ProtocolStep[];
}

export const emergencies: Record<EmergencyType, Emergency> = {
  fire: {
    type: "fire",
    label: "Fire",
    cardDescription: "Fire, smoke or explosion",
    screenTitle: "Fire Emergency",
    question: "Fire emergency?",
    icon: Flame,
    protocolTitle: "Fire Emergency Protocol",
    protocol: [
      { text: "Crawl low under smoke and cover mouth and nose", icon: Wind },
      { text: "Pull the alarm and use a fire extinguisher (if safe)", icon: FireExtinguisher },
      { text: "Use stairs, not the elevator, to evacuate", icon: Footprints },
      { text: "Move to a designated safe meeting point outside", icon: Shield },
      { text: "Once you are safe, call 150 (fire brigade) or 112 if nobody has yet", icon: Phone },
    ],
  },
  accident: {
    type: "accident",
    label: "Accident",
    cardDescription: "Traffic accident, injured people",
    screenTitle: "Accident Emergency",
    question: "Traffic accident?",
    subtitle: "Call 112 immediately and stay safe!",
    icon: CarFront,
    protocolTitle: "Traffic accident Protocol",
    protocol: [
      { text: "Stay calm and ensure your safety", icon: PersonStanding },
      { text: "Turn on hazard lights and set up the warning triangle", icon: TriangleAlert },
      { text: "Check for injuries", icon: HeartPulse },
      { text: "Move to a safe location if possible", icon: Shield },
      { text: "Wait for rescuers and follow their instructions", icon: Siren },
    ],
  },
  other: {
    type: "other",
    label: "Other emergency",
    cardDescription: "Anything else – describe it to the dispatcher",
    screenTitle: "Emergency",
    question: "Help us find you",
    subtitle: "Call 112 and tell the dispatcher what happened. We share your location.",
    icon: Phone,
    protocolTitle: "Emergency Protocol",
    protocol: [
      { text: "Stay calm and ensure your safety", icon: User },
      { text: "Assess the danger around you", icon: Eye },
      { text: "Keep your phone on – the dispatcher may call you back", icon: Phone },
      { text: "Check for injuries and help others if safe", icon: HeartPulse },
      { text: "Move to a safe location", icon: Shield },
      { text: "Follow official instructions and wait for rescuers", icon: User },
    ],
  },
};

export function isEmergencyType(value: string | undefined): value is EmergencyType {
  return value === "fire" || value === "accident" || value === "other";
}
