import { Button } from "@/components/ui/button";
import {FiDownload} from "react-icons/fi";

// components
import Social from "@/components/Social";
import Photo from "@/components/Photo";
import Stats from "@/components/Stats";

const Home = () => {
  return <section className="h-full">
    <div className="container mx-auto h-full">
      <div className="flex flex-col xl:flex-row items-center 
      justify-between xl:pt-8 xl:pb-24">
        {/* text */}
        <div className="text-center xl:text-left order-2 xl:order-0">
          <span className="text-xl">Software Developer</span>
          <h1 className="h1 mb-6">
            Hello I'm <br /> <span className="text-accent-custom">Innocent Tito Muvunyi</span>
          </h1>

          <p className="max-w-[500px] mb-9 text-white/80">Turning ideas and words into functional 
            code and real-world applications.
            </p>
            {/* btn and socials */}
            <div className="flex flex-col xl:flex-row items-center gap-8">
              <a
              href="/assets/cv/InnocentMuvunyi_CV.pdf"
              download="InnocentMuvunyi_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
          >
        <Button 
          variant="outline" 
          size="lg" 
          className="uppercase flex items-center gap-2"
    >
    <span>Download CV</span>
        <FiDownload className="text-xl"/>
          </Button>
            </a>
              <div className="mb-8 xl:mb-0">
                <Social
                  containerStyles="flex gap-6"
                  iconStyles="w-9 h-9 border border-accent-custom rounded-full flex 
                  justify-center items-center text-accent-custom text-base hover:bg-accent-custom hover:text-primary-custom transition-all duration-500"
               />
                </div>
            </div>
        </div>
        {/* photo */}
        <div className="order-1 xl:order-0 mb-8 xl:mb-0">
          <Photo />
        </div>
      </div>
    </div>
    <Stats />
  </section>
}

export default Home
