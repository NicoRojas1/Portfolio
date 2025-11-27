import { FC } from "react";
import Link from "next/link";
import { Button } from "../ui/button";
import { navItemsArray } from "@/constants";


const LinksMenu: FC = () => {
  return ( 
    <div className="hidden md:flex gap-5 text-lg">
    {navItemsArray.map((item) => (
      <Button key={item.href} variant={"link"} asChild>
        <Link href={item.href}>{item.label} </Link>
      </Button>
    ))}
  </div>
   );
}

export default LinksMenu;