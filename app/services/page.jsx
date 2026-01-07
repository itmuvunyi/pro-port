"use client";

import { BsArrowDownRight} from "react-icons/bs";
import Link from "next/link";

const services = [
  {
    num: "01",
    title: "Web Developer",
    description: "Design and develop responsive, modern websites using clean, scalable code tailored to client and business needs.",
    href: "#"
  },
  {
    num: "02",
    title: "Full-Stack Development",
    description: "Build complete web applications from front-end to back-end, including databases, APIs, and authentication.",
    href: "#"
  },
  {
    num: "03",
    title: "Backend & API Development",
    description: "Develop secure and efficient server-side logic, RESTful APIs, and database integrations.",
    href: "#"
  },
  {
    num: "04",
    title: "Website Maintenance & Optimization",
    description: "Improve existing websites by fixing bugs, enhancing performance, and optimizing for speed and SEO.",
    href: "#"
  },
  {
    num: "05",
    title: "Freelance & Contract Development",
    description: "Provide flexible development support for startups, individuals, and teams on short-term or long-term projects.",
    href: "#"
  },
];


import { motion } from "framer-motion";


const Services = () => {
  return <section className="min-h-[80vh] flex flex-col justify-center py-12 xl:py-0">
      <div className="container mx-auto">
        <motion.div 
        initial={{ opacity: 0 }}
        animate={{ 
          opacity: 1,
          transition: { delay: 2.4, duration: 0.4, ease: "easeIn"},
        }}
        className="grid grid-cols-1 md:grid-cols-2 gap-[60px]"
        >
          {services.map((service, index) => {
            return ( 
            <div 
            key={index}
            className="flex-1 flex flex-col justify-center gap-6 group"
            >
              {/* top */}
              <div className="w-full flex justify-between items-center">
                <div className="text-5xl font-extrabold text-outline text-transparent group-hover:text-outline-hover transition-all duration-500">
                  {service.num}
                  </div>
                <Link href={service.href} className="w-[70px] h-[70px] rounded-full bg-white
                group-hover:bg-accent-custom transition-all duration-500 
                flex justify-center items-center hover:-rotate-45">
                <BsArrowDownRight className="text-primary-custom text-3xl"/>
                </Link>
              </div>
              {/* title */}
              <h2 className="text-[42px] font-bold leading-none text-white
              group-hover:text-accent-custom transition-all duration-500">{service.title}</h2>
              {/* description */}
              <p className="text-white/60">{service.description}</p>
              {/* border */}
              <div className="border-b border-white/20 w-full"></div>
            </div>
            );
          })}

        </motion.div>
      </div>
    </section>
}

export default Services