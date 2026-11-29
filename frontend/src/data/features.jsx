import React from "react";
import { BrainCircuit, Briefcase, LineChart, ScrollText } from "lucide-react";

export const features = [
  {
    icon: <BrainCircuit className="w-12 h-12 mb-4 p-2 bg-[#540582] text-[#bb9ae5] border border-[#9266b4] rounded-md" />,
    title: "AI-Powered Career Guidance",
    page: "/dashboard",
    description:
      "Get personalized career advice and insights powered by advanced AI technology.",
  },
  {
    icon: <Briefcase className="w-12 h-12 mb-4 p-2 bg-[#054182] text-[#46bbe9] border border-[#689eb4] rounded-md" />,
    title: "Interview Preparation",
    page: "/interview",
    description:
      "Practice with role-specific questions and get instant feedback to improve your performance.",
  },
  {
    icon: <LineChart className="w-12 h-12 mb-4 p-2  bg-[#0b633e] text-[#84e1a6 border border-[#47a366] rounded-md" />,
    title: "Industry Insights",
    page: "/dashboard",
    description:
      "Stay ahead with real-time industry trends, salary data, and market analysis.",
  },
  {
    icon: <ScrollText className="w-12 h-12 mb-4 p-2 bg-[#860c74] text-[#dfa4e0] border border-[#c67cb6] rounded-md" />,
    title: "Smart Resume Creation",
    page: "/resume-list",
    description: "Generate ATS-optimized resumes with AI assistance.",
  },
];
