import { MoonIcon, SunIcon } from "lucide-react";
import { Button } from "../ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";

export default function ThemeToggle(){
    return<DropdownMenu>
        <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon" className="w-10 h-10 rounded-full">
             <SunIcon className="w-[1.4rem] h-[1.4rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0"/>
             <MoonIcon className="attribute w-[1.4rem] h-[1.4rem] rotate-90 scale-0 transition-all dark:-rotate-0 dark:scale-100"/>
             <span className="sr-only"> Toggle themes</span>
            </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
            <DropdownMenuItem >Light</DropdownMenuItem>
            <DropdownMenuItem >Dark</DropdownMenuItem>
            <DropdownMenuItem >system</DropdownMenuItem>
        </DropdownMenuContent>
    </DropdownMenu>
    
}