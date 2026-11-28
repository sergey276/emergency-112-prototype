import {
  CarFront,
  Eye,
  FireExtinguisher,
  Flame,
  Footprints,
  Cross,
  PersonStanding,
  Phone,
  Shield,
  TriangleAlert,
  User,
  Wind,
  type LucideIcon,
} from "lucide-react";

export type EmergencyType = "fire" | "accident" | "other";

export interface Emergency {
  type: EmergencyType;
  icon: LucideIcon;
  /** Icons of the protocol steps; texts are in `i18n/translations.ts`. */
  protocolIcons: LucideIcon[];
}

export const emergencies: Record<EmergencyType, Emergency> = {
  fire: {
    type: "fire",
    icon: Flame,
    protocolIcons: [Wind, FireExtinguisher, Footprints, Shield, Phone],
  },
  accident: {
    type: "accident",
    icon: CarFront,
    protocolIcons: [PersonStanding, TriangleAlert, Cross, Shield, User],
  },
  other: {
    type: "other",
    icon: Phone,
    protocolIcons: [User, Eye, Phone, Cross, Shield, User],
  },
};

export function isEmergencyType(value: string | undefined): value is EmergencyType {
  return value === "fire" || value === "accident" || value === "other";
}
