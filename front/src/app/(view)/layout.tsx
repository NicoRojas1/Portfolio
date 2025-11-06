import Navs from "@/src/components/navs/nav";
import { FC } from "react";

interface LayoutMainViewProps {
  children:React.ReactNode; 
}
const LayoutMainViews: FC<LayoutMainViewProps> = ({ children }) => {
  return (
     <div className="bg-white ">
      <Navs/>
    <div className="">
      {children}
    </div> 
    </div>
  )
}

export default LayoutMainViews

