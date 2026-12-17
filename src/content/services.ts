import {
  BrushCleaning,
  Droplets,
  Ship,
  Trash2,
  Utensils,
  type LucideIcon,
} from "lucide-react";
import fendersBarges from "@/assets/images/services/fenders-barges.webp";
import lubeOils from "@/assets/images/services/lube-oils.webp";
import shipChandling from "@/assets/images/services/ship-chandling.webp";
import spareParts from "@/assets/images/services/spare-parts.webp";

export interface Service {
  id: string;
  name: string;
  image: string;
  summary: string;
  description: string;
  supplies: string[];
}

export const services: Service[] = [
  {
    id: "ship-chandling",
    name: "Ship chandling",
    image: shipChandling,
    summary: "Everything a ship needs, in port or offshore.",
    description:
      "From provisions and bonded stores to safety equipment and deck supplies, we provide everything a ship needs while in port or offshore. Our chandling services are built around efficiency, quality, and compliance with international standards.",
    supplies: [
      "Provisions",
      "Bonded stores",
      "Safety equipment",
      "Deck supplies",
    ],
  },
  {
    id: "lube-oils",
    name: "Lube oils",
    image: lubeOils,
    summary: "Premium marine lubricants that meet OEM standards.",
    description:
      "We supply premium marine lubricants and oils that ensure vessel performance, protect machinery, and meet OEM standards. Our partnerships with trusted distributors guarantee quality and consistency every time.",
    supplies: ["Marine lubricants", "Machinery oils"],
  },
  {
    id: "spare-parts",
    name: "Spare parts",
    image: spareParts,
    summary: "Certified parts, delivered promptly to cut downtime.",
    description:
      "From pumps and valves to electrical fittings and mechanical components, we source and deliver certified marine spare parts promptly, helping our clients minimize downtime and maintain operational efficiency.",
    supplies: [
      "Pumps",
      "Valves",
      "Electrical fittings",
      "Mechanical components",
    ],
  },
  {
    id: "fenders-barges",
    name: "Fenders and barges",
    image: fendersBarges,
    summary: "Heavy-duty protection for every berthing.",
    description:
      "We provide heavy-duty fenders, barges, and docking equipment that ensure vessel protection during berthing. Every supply meets marine safety standards and is inspected for durability and reliability.",
    supplies: ["Fenders", "Barges", "Docking equipment"],
  },
];

export const additionalServices: {
  name: string;
  icon: LucideIcon;
  description: string;
}[] = [
  {
    name: "Fresh water supply",
    icon: Droplets,
    description:
      "Potable and industrial-grade water delivered directly to your vessel, tested and approved for quality assurance.",
  },
  {
    name: "Garbage and sludge removal",
    icon: Trash2,
    description:
      "Eco-compliant waste and sludge removal services ensuring environmental safety and full adherence to MARPOL standards.",
  },
  {
    name: "Washing of cargo and shore tanks",
    icon: BrushCleaning,
    description:
      "Professional cleaning and maintenance of cargo tanks, shore tanks, and storage systems, handled by trained personnel using standard marine cleaning protocols.",
  },
  {
    name: "Catering, onshore and offshore",
    icon: Utensils,
    description:
      "Full catering and supply solutions for offshore crews. Partnered with global brands to ensure consistent quality and prompt delivery.",
  },
  {
    name: "Marine logistics and consultancy",
    icon: Ship,
    description:
      "Human and material transport between shore and offshore platforms, supported by modern logistics and seasoned coordination.",
  },
];
