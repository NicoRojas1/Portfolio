"use client"
import { FC } from "react";

// interface NavsProps {
  
// }
 
const Navs: FC= () => {
  return ( 
    <div className=" flex flex-row mt-0.5  border-b-2  justify-between items-center  p-1">
      <div className=" p-0.5 ">
      <h1 className="text-3xl"> Nicolas Rojas </h1>
      <p className="font-light ml-10">Desarrollador Full Stack</p>
      </div> 

      <ul className=" flex gap-20 mr-30">
        <li> inicio</li>
        <li> Quien soy </li>
       <li>Proyectos  </li> 
       <li> contacto </li>
      </ul>
    </div>
   );
}
 
export default Navs;