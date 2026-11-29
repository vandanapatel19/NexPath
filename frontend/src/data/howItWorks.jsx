import React from "react";
import { UserPlus, FileEdit, Users, LineChart } from "lucide-react";

export const howItWorks = [
  {
    title: "Professional Onboarding",
    description: "Share your industry and expertise for personalized guidance",
    icon: <UserPlus className="w-16 h-16 p-4 rounded-full bg-[rgb(44,117,135)] text-[#cceae7] border border-[#5aa3a9] flex items-center justify-center" />,
  },
  {
    title: "Craft Your Documents",
    description: "Create ATS-optimized resumes and compelling cover letters",
    icon: <FileEdit className="w-16 h-16 p-4 rounded-full bg-[#054182] text-[#46bbe9] border border-[#5d6eb7] flex items-center justify-center" />,
  },
  {
    title: "Prepare for Interviews",
    description:
      "Practice with AI-powered mock interviews tailored to your role",
    icon: <Users className="w-16 h-16 p-4 rounded-full bg-[rgb(58,58,129)] text-[#d3ccea] border border-[#6a5fac] flex items-center justify-center" />,
  },
  {
    title: "Track Your Progress",
    description: "Monitor improvements with detailed performance analytics",
    icon: <LineChart className="w-16 h-16 p-4 rounded-full bg-[rgb(36,126,79)] text-[#ccead6] border border-[#77c78f] flex items-center justify-center" />,
  },
];
