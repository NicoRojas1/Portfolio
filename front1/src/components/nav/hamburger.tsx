"use client";

import { FC, useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "../ui/sheet";
import { Menu } from "lucide-react";
import { Button } from "../ui/button";
import Link from "next/link";
import { navItemsArray } from "@/constants";



const MobileMenu: FC= () => {
  const [ open , setOpen] = useState(false);
  return ( 
    <Sheet open={open} onOpenChange={setOpen}>
    <SheetTrigger className="md:hidden">
      <Menu size={30} />
    </SheetTrigger>
    <SheetContent side="right">
      <div className="flex flex-col gap-4 mt-10">
        {navItemsArray.map((item) => (
          <Button key={item.href} 
            variant={"link"} 
            asChild
            onClick={() => setOpen(false)}
            >
            <Link href={item.href}>{item.label} </Link>
          </Button>
        ))}
      </div>
    </SheetContent>
  </Sheet>
   );
}

export default MobileMenu;