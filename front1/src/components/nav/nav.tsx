"use client";
import { FC } from "react";
import Logo from "./logo";
import MenuNav from "./manuNav";

// interface NavsProps {

// }

const Navbar: FC = () => {
  return (
    <nav className=" flex flex-row mt-0.5  fixed top-0 w-full not-visited: border-b-2  justify-between items-center  ">
      <Logo /> 
      <MenuNav/>
    </nav>
  );
};

export default Navbar;
