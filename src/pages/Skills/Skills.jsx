import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import IconCloudDemo from "@/components/globe";
import { Code2, Database, Layout, Cpu } from "lucide-react";
import { FaReact, FaNodeJs,FaGitAlt} from "react-icons/fa";
import { SiTailwindcss, SiPostgresql, SiFirebase } from "react-icons/si";
import { BsFileEarmarkCode } from "react-icons/bs";
import { TbBrandVscode } from "react-icons/tb";

const SkillCard = ({ icon: Icon, title, skills }) => (
  <Card className="bg-gray-900/80 border border-gray-700 hover:scale-[1.02] transition-all duration-300">
    <CardContent className="p-6">
      <div className="flex items-center gap-4 mb-6">
        <div className="p-3 rounded-xl bg-gray-800/50 text-white">
          <Icon className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-bold text-white">{title}</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <Badge
            key={index}
            variant="outline"
            className="bg-gray-800/50 text-gray-100 border-gray-600 py-2 px-3 flex items-center gap-2"
          >
            {skill.icon}
            <span className="font-medium">{skill.name}</span>
          </Badge>
        ))}
      </div>
    </CardContent>
  </Card>
);

const SkillsSection = () => {
  const skillCategories = [
    {
      icon: Code2,
      title: "Programming Languages",
      skills: [
        { name: "C", icon: <BsFileEarmarkCode className="w-4 h-4" /> },
        { name: "C++", icon: <BsFileEarmarkCode className="w-4 h-4" /> },
        { name: "Java", icon: <BsFileEarmarkCode className="w-4 h-4" /> },
        { name: "SQL", icon: <BsFileEarmarkCode className="w-4 h-4" /> },
      ],
    },
    {
      icon: Layout,
      title: "Frontend Development",
      skills: [
        { name: "ReactJS", icon: <FaReact className="w-4 h-4 text-[#61DAFB]" /> },
        { name: "HTML", icon: <BsFileEarmarkCode className="w-4 h-4 text-[#E34F26]" /> },
        { name: "CSS", icon: <BsFileEarmarkCode className="w-4 h-4 text-[#1572B6]" /> },
        { name: "JavaScript", icon: <BsFileEarmarkCode className="w-4 h-4 text-yellow-400" /> },
        { name: "Tailwind CSS", icon: <SiTailwindcss className="w-4 h-4 text-[#38B2AC]" /> },
      ],
    },
    {
      icon: Database,
      title: "Backend & Database",
      skills: [
        { name: "Node.js", icon: <FaNodeJs className="w-4 h-4 text-[#339933]" /> },
        { name: "REST APIs", icon: <BsFileEarmarkCode className="w-4 h-4 text-[#FF6C37]" /> },
        { name: "PostgreSQL", icon: <SiPostgresql className="w-4 h-4 text-[#336791]" /> },
        { name: "Firebase", icon: <SiFirebase className="w-4 h-4 text-[#FFCA28]" /> },
        { name: "Git", icon: <FaGitAlt className="w-4 h-4 text-[#F05032]" /> },
        { name: "VS Code", icon: <TbBrandVscode className="w-4 h-4 text-[#007ACC]" /> },
        
      ],
    },
    {
      icon: Cpu,
      title: "CS Concepts",
      skills: [
        { name: "DSA", icon: <BsFileEarmarkCode className="w-4 h-4" /> },
        { name: "OOPs", icon: <BsFileEarmarkCode className="w-4 h-4" /> },
        { name: "STL", icon: <BsFileEarmarkCode className="w-4 h-4" /> },
      ],
    },
  ];

  return (
    <main className="pt-16 text-white min-h-screen bg-[#04081A] relative">
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none"></div>
      <section className="container mx-auto px-4 py-12 relative z-10">
        <div className="flex justify-center items-center mb-8">
          <IconCloudDemo />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <SkillCard
              key={index}
              icon={category.icon}
              title={category.title}
              skills={category.skills}
            />
          ))}
        </div>
      </section>
      <style jsx>{`
        .bg-grid-pattern {
          background-image: linear-gradient(to right, rgba(100, 100, 255, 0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(100, 100, 255, 0.1) 1px, transparent 1px);
          background-size: 30px 30px;
        }
      `}</style>
    </main>
  );
};

export default SkillsSection;



