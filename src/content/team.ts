import funmi from "@/assets/images/team/funmi-odunsanya.webp";
import ite from "@/assets/images/team/iteoluwakiishi-oderinde.webp";
import nifemi from "@/assets/images/team/nifemi-abu.webp";
import olajumoke from "@/assets/images/team/olajumoke-abu.webp";
import darasimi from "@/assets/images/team/oluwadarasimi-abu.webp";

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  /** Scale and origin that bring differently framed photos to one crop. */
  crop?: { scale: number; origin: string };
  bio: string[];
}

/** Ordered by seniority; the first entry is featured. */
export const team: TeamMember[] = [
  {
    name: "Mrs. Olajumoke Olubukola Abu",
    role: "Managing Director / CEO",
    image: olajumoke,
    bio: [
      "Mrs. Abu is an energetic entrepreneur who has travelled many paths in her career: a pioneer in business and a seasoned shipping administrator, with over 20 years of hands-on experience.",
      "A trailblazer with a strong passion for her work and a member of IMC, she has earned a place as a board member in many blue-chip companies.",
    ],
  },
  {
    name: "Ms. Nifemi Abu",
    role: "Executive Director",
    image: nifemi,
    crop: { scale: 2, origin: "47% 18%" },
    bio: [
      "Ms. Abu plays a vital role in decision-making at Dolfs Shipping, one of the strengths that sustains the business. She plays a major role in purchasing and logistics.",
    ],
  },
  {
    name: "Mr. Oluwadarasimi Abu",
    role: "General Manager",
    image: darasimi,
    bio: [
      "Mr. Abu has vast experience in the maritime industry and has grown into a major player in petroleum surveying and inspection, acting as principal agent to reliable buyers and sellers of refined products such as PMS, DPK and AGO.",
      "His ability, tenacity and prudence are essential to the smooth, efficient management of Dolfs Shipping.",
    ],
  },
  {
    name: "Mr. Funmi Odunsanya",
    role: "Logistics Manager",
    image: funmi,
    bio: [
      "Mr. Odunsanya heads our logistics. His effectiveness and reliability in the department earned him the position of logistics manager.",
    ],
  },
  {
    name: "Ms. Iteoluwakiishi Oderinde",
    role: "Chief Accountant",
    image: ite,
    crop: { scale: 1.15, origin: "48% 60%" },
    bio: [
      "An accountant whose professionalism ensures transparent and efficient financial operations within the company. Trusted for her integrity and precision.",
    ],
  },
];
