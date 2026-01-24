import Image from "next/image";

import { Button } from "@/components/ui/button"
import ThemeToggle from "@/components/shared/theme.toggle";
export default function Home() {
  return (
    
        <div >
          <div className="w-100 flex justify-end">
            <ThemeToggle/>
          </div>
          <h1 className=" text-blue-500 ">
           welcome to our world
          </h1>
          <h1 className="font-bold text-blue-500 font-Macondo">
           welcome to our world
          </h1>
          <Button variant="destructive"> click me, please!</Button>
        </div>
        
  );
  
}
