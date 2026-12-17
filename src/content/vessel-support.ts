import {
  Anchor,
  BadgeCheck,
  Cog,
  Droplet,
  FileCheck,
  FileText,
  Fuel,
  Handshake,
  Recycle,
  ShoppingCart,
  Stamp,
  Truck,
  Users,
  Wallet,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export interface SupportGroup {
  id: string;
  name: string;
  summary: string;
  /** Position of the hotspot on the aerial vessel photo, in percent. */
  spot: { x: number; y: number };
  items: { name: string; icon: LucideIcon; description: string }[];
}

export const supportGroups: SupportGroup[] = [
  {
    id: "clearance",
    name: "Port and clearance",
    summary: "Paperwork, authorities and a safe berth.",
    spot: { x: 59, y: 30 },
    items: [
      {
        name: "Port clearance and documentation",
        icon: FileCheck,
        description:
          "We manage all port documentation and regulatory requirements for smooth vessel entry and departure.",
      },
      {
        name: "Vessel clearance (NPA and ship agency)",
        icon: Stamp,
        description:
          "Complete clearance with NPA, customs, immigration, and port authorities handled professionally.",
      },
      {
        name: "Docking services",
        icon: Anchor,
        description:
          "Safe berthing and docking coordination for loading and unloading operations.",
      },
    ],
  },
  {
    id: "supply",
    name: "Supply",
    summary: "Stores, fuel, parts and cash, delivered on board.",
    spot: { x: 45, y: 42 },
    items: [
      {
        name: "Provisions and supplies",
        icon: ShoppingCart,
        description:
          "Fresh, bonded, and technical supplies delivered directly to vessel, offshore or at berth.",
      },
      {
        name: "Bunkering coordination",
        icon: Fuel,
        description: "Safe and compliant fuel supply coordination for vessels.",
      },
      {
        name: "Spare parts procurement",
        icon: Cog,
        description:
          "Sourcing genuine marine spare parts from trusted manufacturers and global partners.",
      },
      {
        name: "Cash to Master (CTM)",
        icon: Wallet,
        description:
          "Secure, confidential, and timely delivery of Cash to Master handled with verification.",
      },
    ],
  },
  {
    id: "technical",
    name: "Technical and environmental",
    summary: "Repairs, hull care and compliant disposal.",
    spot: { x: 33, y: 53 },
    items: [
      {
        name: "Repairs and maintenance",
        icon: Wrench,
        description:
          "On-demand technical, mechanical, and electrical repairs by certified marine technicians.",
      },
      {
        name: "Underwater cleaning",
        icon: Droplet,
        description:
          "Hull cleaning, propeller polishing, and underwater inspections by certified divers.",
      },
      {
        name: "Waste disposal and environmental compliance",
        icon: Recycle,
        description:
          "Collection and disposal of vessel waste in line with MARPOL and environmental standards.",
      },
    ],
  },
  {
    id: "crew",
    name: "Crew and personnel",
    summary: "Changes, transfers, permits and welfare.",
    spot: { x: 23, y: 64 },
    items: [
      {
        name: "Crew management and support",
        icon: Users,
        description:
          "Crew changes, welfare, documentation, accommodation, and full personnel coordination.",
      },
      {
        name: "Personnel handling (meet and greet)",
        icon: Handshake,
        description:
          "Airport pickups, escort services, immigration facilitation, and safe crew transfers.",
      },
      {
        name: "Protocol services",
        icon: BadgeCheck,
        description:
          "Professional protocol support for crew, officials, and technical personnel.",
      },
      {
        name: "Transport coordination",
        icon: Truck,
        description:
          "Movement of equipment, supplies, and personnel between port, terminal, and offshore sites.",
      },
      {
        name: "TWP, expatriate quota and visa services",
        icon: FileText,
        description:
          "Processing Temporary Work Permits, expatriate quotas, and immigration approvals for foreign crew.",
      },
    ],
  },
];
