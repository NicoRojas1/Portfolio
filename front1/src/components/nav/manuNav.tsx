import { FC } from "react";

import MobileMenu from "./hamburger";
import LinksMenu from "./linksMenu";


const MenuNav: FC = () => {
  return (
    <div className="flex items-center  mr-5">
      {/* Desktop links */}
      <LinksMenu/>

      {/* Mobile */}
      <MobileMenu/>
    </div>
  );
};

export default MenuNav;
