"use client";

import { introAnimation } from "@/animation/introAnimation";
import Image from "next/image";
import { FC, useEffect, useRef } from "react";

// interface HeroProps {

// }

const Hero: FC = () => {
  const heroRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    introAnimation(heroRef.current);
  }, []);
  return (
    <div className=" h-screen grid grid-cols-2 ">
      <div
        ref={heroRef}
        className=" flex flex-col items-start mt-48 ml-20 "
      >
        <p className="text-6xl font-bold fade1 "> Hola, </p>
        <h1 className="text-5xl font-bold fade-in ml-10 mt-4 fade2 ">
          {" "}
        Soy Nicolas Rojas{" "}
        </h1>
        <p className="text-2xl mt-5 font-light fade-in ml-48 fade3 ">
          {" "}
          Desarrollador Full Stack{" "}
        </p>
      </div>
      <div 
     
      className="flex flex-col items-center  ">
        <div className="bg-slate-500 w-full mt-28 rounded-lg h-96 flex 
        justify-center items-center shadow-lg shadow-black/30  fade2">
          <Image
            src="/down-arrow.png"
            alt="down arrow"
            width={80}
            height={80}
            className="animate-bounce mt-48 mb-10 "
          >
            
          </Image>
        </div>
      <div className="
      text-2xl flex flex-col items-center font-semibold
        fade3
        " >
        <p>Sigue bajando </p>
        <p> flecha</p>
      </div>
      </div>
    
    
    </div>
  );
};

export default Hero;
