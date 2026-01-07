"use client";

import { motion } from "framer-motion";
import React, { useState} from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

import { BsArrowUpRight, BsGithub } from "react-icons/bs";

import { 
  Tooltip, 
  TooltipContent, 
  TooltipProvider, 
  TooltipTrigger 
} from "@/components/ui/tooltip";

import Link from "next/link";
import Image from "next/image";

import WorkSliderBtns from "@/components/WorkSliderBtns";

const projects = [
  {
    num: "01",
    category: "Frontend",
    title: "project 1",
    description: "A web platform developed to showcase the activities, initiatives, and impact of the Afican Leadership University Think Tank `Academic avengers`, highlighting research, discussions, and collaborative projects.",
    stack: [{ name: "Next.js"}, { name: "Tailwind CSS"}, {
      name: "TypeScript" }],
      image: "/assets/work/c.png",
      live: "https://academ-aven.vercel.app/",
      github: "https://github.com/itmuvunyi/academ-aven",
  },

  {
    num: "02",
    category: "fullstack",
    title: "project 2",
    description: "FarmHub is a comprehensive digital platform designed to empower farmers by bridging the gap between technology and agriculture. It combines an equipment rental system, a farmer-to-farmer marketplace, and AI-powered pest diagnosis to enhance productivity and market access.",
    stack: [{ name: "React 17"}, { name: "Tailwind.css"}, {
      name: "Java Spring Boot" }],
      image: "/assets/work/b.png",
      live: "https://farm-hub4.vercel.app/",
      github: "https://github.com/k10-j/farm_hub",
  },

  {
    num: "03",
    category: "frontend",
    title: "project 3",
    description: "Built a livestream system with real-time data handling powered by Socket.IO, a TypeScript and Express.js backend, and a responsive Tailwind CSS frontend.",
    stack: [{ name: "TypeScript"}, { name: "Socket.io"}, { name: "Tailwind.css"}],
      image: "/assets/work/a.png",
      live: "",
      github: "https://github.com/itmuvunyi/Live-stream",
  },
]

const Work = () => {
  const [project, setProject] = useState(projects[0]);

  const handleSlideChange = (swiper) => {
    // get current slide index
    const currentIndex = swiper.activeIndex;
    // update project state based on current slide index
    setProject(projects[currentIndex]);
  }
  return <motion.section 
  initial={{opacity:0}}
  animate={{
    opacity: 1,
    transition: {delay: 2.4, duration: 0.4, ease: "easeIn"},
  }}
  className="min-h-[80vh] flex flex-col justify-center py-12 xl:px-0"
  >
    <div className="container mx-auto">
      <div className="flex flex-col xl:flex-row xl:gap-[30px]">
        <div className="w-full xl:w-[50%] xl:h-[460px] 
        flex flex-col xl:justify-between order-2 xl:order-0">
          <div className="flex flex-col gap-[30px] h-[50%]">
            {/* outline num */}
            <div className="text-8xl leading-none font-extrabold 
            text-transparent text-outline">
              {project.num}
              </div>
              {/* project category */}
              <h2 className="text-[42px] font-bold leading-none text-white
              group-hover:text-accent-custom transition-all duration-500 capitalize">
                {project.category} Project
                </h2>
                {/* project description */}
                <p className="text-white/60">{project.description}</p>
                {/* stack */}
                <ul className="flex gap-4">
                  {project.stack.map((item, index) => {
                    return ( <li key={index} className="text-xl text-accent-custom">
                      {item.name}
                      {/* remove the last comma */}
                      {index !== project.stack.length - 1 && ","}

                    </li> );
                  })}
                </ul>
                {/* border */}
                <div className="border border-white/20"></div>
                {/* buttons */}
                <div className="flex items-center gap-4">
                  {/* live project button */}
                  <Link href={project.live} target="_blank" rel="noopener noreferrer">
                    <TooltipProvider delayDuration={100}>
                      <Tooltip>
                        <TooltipTrigger className="w-[70px] h-[70px] 
                        rounded-full bg-white/5 flex justify-center items-center group">
                          <BsArrowUpRight className="text-white text-3xl group-hover:text-accent-custom" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Live project</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </Link>

                  {/* github project button */}
                  <Link href={project.github} target="_blank" rel="noopener noreferrer">
                    <TooltipProvider delayDuration={100}>
                      <Tooltip>
                        <TooltipTrigger className="w-[70px] h-[70px] 
                        rounded-full bg-white/5 flex justify-center items-center group">
                          <BsGithub className="text-white text-3xl group-hover:text-accent-custom" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Github repository</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </Link>
                </div>
                
          </div>
          </div>
        <div className="w-full xl:w-[50%]">
          <Swiper 
            spaceBetween={30}
            slidesPerView={1}
            className="xl:h-[520px] mb-12"
            onSlideChange={handleSlideChange}
          >
            {projects.map((project, index) => {
              return (
                <SwiperSlide key={index} className="w-full">
                  <div className="h-[460px] relative group flex 
                  justify-center items-center bg-pink-50/20">
                    {/* overlay */}
                    <div className="absolute top-0 bottom-0 w-full h-full
                    bg-black/10 z-10"></div>
                    {/* image */}
                    <div className="relative w-full h-full">
                      <Image 
                      src={project.image}
                      fill
                      className="object-cover"
                      alt=""
                      />
                    </div>
                  </div>
                  </SwiperSlide>
              );
            })}
            {/* buttons */}
            {/* <WorkSliderBtns /> */}
            <WorkSliderBtns
                containerStyles="flex gap-2 absolute right-0 bottom-[calc(50%_-_22px)]
                xl:bottom-0 z-20 w-full justify-between xl:w-max xl:justify-none"
                btnStyles="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent-custom transition"
                iconsStyles="text-white text-xl"
          />

          </Swiper>
        </div>
      </div>
      </div>
    </motion.section>
}

export default Work