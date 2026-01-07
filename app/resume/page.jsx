"use client";

import { motion } from "framer-motion";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";

import {
  FaHtml5,
  FaCss3,
  FaJs,
  FaReact,
  FaNodeJs,
  FaFigma,
} from "react-icons/fa";
import { SiNextdotjs, SiTailwindcss } from "react-icons/si";
import { Tooltip, TooltipProvider } from "@radix-ui/react-tooltip";
import { TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const about = {
  title: "About me",
  description: "A driven software engineering student focused on building reliable, user-centered applications and continuously growing through real-world problem solving",
  info: [
    { fieldName: "Name", fieldValue: "Innocent Tito Muvunyi" },
    { fieldName: "Phone", fieldValue: "(+250) 798 636 824" },
    { fieldName: "Experience", fieldValue: "3+ Years" },
    { fieldName: "Nationality", fieldValue: "Rwandan" },
    { fieldName: "Freelance", fieldValue: "Available" },
        { fieldName: "Email", fieldValue: "muvunyiinnocent054@gmail.com" },
    { fieldName: "Languages", fieldValue: "Kinyarwanda, English" },
  ],
};

const experience = {
  icon: "/assets/resume/badge.svg",
  title: "My experience",
  description: "Practical experience gained through internships, freelance projects, web solutions.",
  items: [
    { company: "Ida Tech", position: "Web Developer", duration: "Feb 2023 - May 2023" },
    { company: "Future Interns", position: "Full Stack Developer Intern", duration: "Dec 2025 - Jan 2026" },
    { company: "Brainiacs", position: "Full Stack Developer", duration: "Sept 2024 - Aug 2025" },
    { company: "BrightForth", position: "Web Developer", duration: "Sept 2023 - Feb 2025" },
    { company: "Twine", position: "Freelance Logo Designer", duration: "2025 - Present" },
    { company: "Twine", position: "Freelance Full Stack Developer", duration: "2025 - Present" },
  ],
};

const education = {
  icon: "/assets/resume/cap.svg",
  title: "My education",
  description: "Bachelor's student in Software Engineering with hands-on experience in web and full-stack development.",
  items: [
    {
      institution: "African Leadership University",
      degree: "BSc in Software Engineering",
      duration: "Sept 2024 - Present",
    },
    {
      institution: "Mulindi TVET School",
      degree: "Software Development",
      duration: "2020 - 2023",
    },
    // {
    //   institution: "African Leadership University",
    //   degree: "BSc in Software Engineering",
    //   duration: "Sept 2024 - Present",
    // },
    // {
    //   institution: "African Leadership University",
    //   degree: "BSc in Software Engineering",
    //   duration: "Sept 2024 - Present",
    // },
    // {
    //   institution: "African Leadership University",
    //   degree: "BSc in Software Engineering",
    //   duration: "Sept 2024 - Present",
    // },
  ],
};

const skills = {
  title: "My Skills",
  description: "A strong set of front-end and full-stack skills focused on building modern, responsive, and scalable web applications.",
  skillsList: [
    { icon: <FaHtml5 />, name: "html 5" },
    { icon: <FaCss3 />, name: "css 3" },
    { icon: <FaJs />, name: "javascript" },
    { icon: <FaReact />, name: "react.js" },
    { icon: <SiNextdotjs />, name: "next.js" },
    { icon: <SiTailwindcss />, name: "tailwind.css" },
    { icon: <FaNodeJs />, name: "node.js" },
    { icon: <FaFigma />, name: "figma" },
  ],
};

/* ---------------- component ---------------- */

export default function Resume() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.4 }}
      className="min-h-[80vh] flex items-center justify-center py-12 xl:py-0"
    >
      <div className="container mx-auto px-4">
        <Tabs defaultValue="experience" className="flex flex-col xl:flex-row gap-[60px]">
          
          {/* sidebar / tabs List: Full width on mobile, fixed width on desktop */}
          <TabsList className="flex flex-col w-full max-w-[380px] mx-auto xl:mx-0 gap-4">
            <TabsTrigger value="experience">Experience</TabsTrigger>
            <TabsTrigger value="education">Education</TabsTrigger>
            <TabsTrigger value="skills">Skills</TabsTrigger>
            <TabsTrigger value="about">About me</TabsTrigger>
          </TabsList>

          <div className="min-h-[70vh] w-full">
            
            {/* Experience content */}
            <TabsContent value="experience" className="w-full">
              <div className="flex flex-col gap-[30px] text-center xl:text-left">
                <h3 className="text-3xl md:text-4xl font-bold">{experience.title}</h3>
                <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0 text-sm md:text-base">
                  {experience.description}
                </p>
                <ScrollArea className="h-[400px]">
                  <ul className="grid grid-cols-1 lg:grid-cols-2 gap-\[20px\] pr-4">
                    {experience.items.map((item, index) => (
                      <li key={index} className="bg-[#232329] min-h-\[160px\] py-6 px-8 rounded-xl flex flex-col justify-center items-center lg:items-start gap-1">
                        <span className="text-accent-custom text-sm">{item.duration}</span>
                        <h3 className="text-lg md:text-xl max-w-[260px] text-center lg:text-left leading-tight">
                          {item.position}
                        </h3>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="w-\[6px\] h-\[6px\] rounded-full bg-accent-custom"></span>
                          <p className="text-white/60 text-sm">{item.company}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </ScrollArea>
              </div>
            </TabsContent>
{/* Education */}
            <TabsContent value="education" className="w-full">
               <div className="flex flex-col gap-[30px] text-center xl:text-left">
                <h3 className="text-3xl md:text-4xl font-bold">{education.title}</h3>
                <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0 text-sm md:text-base">
                  {education.description}
                </p>
                <ScrollArea className="h-[400px]">
                  <ul className="grid grid-cols-1 lg:grid-cols-2 gap-\[20px\] pr-4">
                    {education.items.map((item, index) => (
                      <li key={index} className="bg-[#232329] min-h-\[160px\] py-6 px-8 rounded-xl flex flex-col justify-center items-center lg:items-start gap-1">
                        <span className="text-accent-custom text-sm">{item.duration}</span>
                        <h3 className="text-lg md:text-xl max-w-[260px] text-center lg:text-left leading-tight">
                          {item.degree}
                        </h3>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="w-\[6px\] h-\[6px\] rounded-full bg-accent-custom"></span>
                          <p className="text-white/60 text-sm">{item.institution}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </ScrollArea>
              </div>
            </TabsContent>

            {/* skills content */}
            <TabsContent value="skills" className="w-full h-full">
              <div className="flex flex-col gap-[30px] text-center xl:text-left">
                <div>
                <h3 className="text-3xl md:text-4xl font-bold">{skills.title}</h3>
                <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0 text-sm md:text-base">
                  {skills.description}
                </p>
                </div>
                <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 xl:gap-[30px]">
                  {skills.skillsList.map((skill, index) => {
                    return ( <li key={index}>
                      <TooltipProvider delayDuration={100}>
                        <Tooltip>
                          <TooltipTrigger className="w-full h-[150px] bg-[#232329] rounded-xl flex justify-center items-center group">
                            <div className="text-6xl group-hover:text-accent-custom transition-all duration-300">
                              {skill.icon}
                            </div>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p className="capitalize">{skill.name}</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </li>
                  );
})}
                </ul>
              </div>
            </TabsContent>

            <TabsContent value="about" className="w-full text-center xl:text-left">
  <div className="flex flex-col gap-[30px]">
    <h3 className="text-4xl font-bold">{about.title}</h3>
    <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0">
      {about.description}
    </p>
    {/* Grid: 1 col on mobile, 2 cols on desktop. Increased max-width for better spacing */}
    <ul className="grid grid-cols-1 xl:grid-cols-2 gap-y-6 max-w-[800px] mx-auto xl:mx-0 font-mono">
      {about.info.map((item, index) => {
        return (
          <li 
            key={index} 
            className="flex items-center justify-center xl:justify-start gap-4"
          >
            {/* Label - Muted color */}
            <span className="text-white/60 text-sm md:text-base">
              {item.fieldName}
            </span>
            
            {/* Value - Bright white, larger, monospaced */}
            <span className="text-white text-base md:text-lg font-semibold">
              {item.fieldValue}
            </span>
          </li>
        );
      })}
    </ul>
  </div>
</TabsContent>

          </div>
        </Tabs>
      </div>
    </motion.section>
  );
}