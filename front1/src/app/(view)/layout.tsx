
import Navbar from "@/components/nav/nav";
import { FC } from "react";

interface LayoutMainViewProps {
  children:React.ReactNode; 
}
const LayoutMainViews: FC<LayoutMainViewProps> = ({ children }) => {
  return (
     <div className="bg-white  ">
      <Navbar  />
    <div className="mt-16 p-1.5 ">
      {children}
    </div> 
    </div>
  )
}

export default LayoutMainViews

