import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedCube } from "@/components/3D/AnimatedCube";
import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";
import profile from '@/assets/profile.jpg';
import My_resume from '@/assets/My_resume.pdf';

export const Hero = () => {
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/80 to-background/95" />
      </div>

      {/* Animated background glow */}
      <div className="absolute inset-0 hero-glow opacity-30" />

      {/* 3D Cube - Background decoration */}
      <div className="absolute top-1/4 right-1/8 w-32 h-32 md:w-48 md:h-48 floating opacity-30">
        <AnimatedCube />
      </div>

      {/* Content Container */}
      <div className="relative z-10 px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8 text-center lg:text-left"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Hi, I'm{" "}
              <span className="gradient-text">Innocent Tito Muvunyi</span>
            </h1>
            
            <h2 className="text-xl md:text-2xl lg:text-3xl text-muted-foreground font-light">
              Aspiring Software Engineer
            </h2>
            
            <p className="text-lg md:text-xl leading-relaxed text-muted-foreground max-w-2xl lg:max-w-none">
              Crafting innovative digital experiences with modern web technologies. 
              Passionate about clean code, beautiful designs, and solving complex problems.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-primary to-accent hover:shadow-glow transition-all duration-300"
                onClick={scrollToAbout}
              >
                View My Work
              </Button>
              <a href={My_resume} target="_blank" rel="noopener noreferrer" >
              <Button 
                variant="outline" 
                size="lg"
                className="border-primary/20 hover:border-primary hover:bg-primary/5"
              >
                Download CV
              </Button>
              </a>
            </div>
          </motion.div>

          {/* Professional Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Glow effect behind image */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-2xl scale-110"></div>
              
              {/* Main image container */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-primary/30 shadow-2xl bg-gradient-to-br from-primary/10 to-accent/10 backdrop-blur-sm"
              >
                <img 
                  src={profile}
                  alt="Innocent Tito Muvunyi - Software Engineer"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                
                {/* Subtle overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent"></div>
              </motion.div>

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1, duration: 0.5 }}
                className="absolute -bottom-4 -right-4 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold shadow-lg"
              >
                Available for Hire
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <Button
          variant="ghost"
          size="sm"
          onClick={scrollToAbout}
          className="flex flex-col items-center gap-2 text-muted-foreground"
        >
          <span className="text-sm">Scroll to explore</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </Button>
      </motion.div>
    </section>
  );
};