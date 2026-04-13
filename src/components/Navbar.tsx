import * as React from 'react';
import { Search, Menu, ChevronDown, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function Navbar() {
  return (
    <nav className="bg-white border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-20 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex items-center">
            <span className="text-2xl font-bold text-blue-600">SB</span>
            <span className="text-2xl font-bold text-gray-800 ml-1">SOURCING</span>
            <span className="text-xs font-semibold text-gray-500 ml-1 self-end mb-1">LTD.</span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8 text-sm font-semibold text-gray-700">
          <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
          
          <DropdownMenu>
            <DropdownMenuTrigger className="hover:text-blue-600 transition-colors flex items-center gap-1 outline-none">
              About Us <ChevronDown size={14} />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56">
              <DropdownMenuItem render={<Link to="/company-profile" className="w-full" />}>
                Company Profile
              </DropdownMenuItem>
              <DropdownMenuItem render={<Link to="/mission-vision-values" className="w-full" />}>
                Mission, Vision & Values
              </DropdownMenuItem>
              <DropdownMenuItem render={<Link to="/chairman-message" className="w-full" />}>
                Chairman/MD Message
              </DropdownMenuItem>
              <DropdownMenuItem render={<Link to="/board-of-director" className="w-full" />}>
                Board of Director
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Link to="/our-service" className="hover:text-blue-600 transition-colors">Our Service</Link>
          
          <DropdownMenu>
            <DropdownMenuTrigger className="hover:text-blue-600 transition-colors flex items-center gap-1 outline-none">
              Products <ChevronDown size={14} />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56">
              <DropdownMenuSub>
                <DropdownMenuSubTrigger className="flex items-center justify-between w-full">
                  Knit <ChevronRight size={14} className="ml-auto" />
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent className="w-48">
                  <DropdownMenuItem render={<Link to="/knit-mens" />}>
                    Knit – Men’s
                  </DropdownMenuItem>
                  <DropdownMenuItem render={<Link to="/knit-womens" />}>
                    Knit – Women’s
                  </DropdownMenuItem>
                  <DropdownMenuItem render={<Link to="/knit-kids" />}>
                    Knit – Kid’s
                  </DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuSub>

              <DropdownMenuSub>
                <DropdownMenuSubTrigger className="flex items-center justify-between w-full">
                  Woven <ChevronRight size={14} className="ml-auto" />
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent className="w-48">
                  <DropdownMenuItem render={<Link to="/woven-mens" />}>
                    Woven – Men’s
                  </DropdownMenuItem>
                  <DropdownMenuItem render={<Link to="/woven-womens" />}>
                    Woven – Women’s
                  </DropdownMenuItem>
                  <DropdownMenuItem render={<Link to="/woven-kids" />}>
                    Woven – Kid’s
                  </DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuSub>

              <DropdownMenuSub>
                <DropdownMenuSubTrigger className="flex items-center justify-between w-full">
                  Sweater <ChevronRight size={14} className="ml-auto" />
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent className="w-48">
                  <DropdownMenuItem render={<Link to="/sweater-mens" />}>
                    Sweater – Men’s
                  </DropdownMenuItem>
                  <DropdownMenuItem render={<Link to="/sweater-womens" />}>
                    Sweater – Women’s
                  </DropdownMenuItem>
                  <DropdownMenuItem render={<Link to="/sweater-kids" />}>
                    Sweater – Kid’s
                  </DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuSub>

              <DropdownMenuItem render={<Link to="/denim" className="w-full" />}>
                Denim
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Link to="/contact-us" className="hover:text-blue-600 transition-colors">Contact</Link>
          
          <button className="hover:text-blue-600 transition-colors">
            <Search size={18} />
          </button>
          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white cursor-pointer">
            <Menu size={20} />
          </div>
        </div>

        {/* Mobile Menu */}
        <div className="lg:hidden">
          <Sheet>
            <SheetTrigger render={<Button variant="ghost" size="icon" />}>
              <Menu size={24} />
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] overflow-y-auto">
              <SheetHeader>
                <SheetTitle className="text-left">SB SOURCING LTD</SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-4 mt-8">
                <Link to="/" className="text-lg font-semibold border-b pb-2">Home</Link>
                
                <div className="flex flex-col gap-2">
                  <span className="text-sm font-bold text-gray-400 uppercase tracking-wider">About Us</span>
                  <Link to="/company-profile" className="pl-4 text-gray-600">Company Profile</Link>
                  <Link to="/mission-vision-values" className="pl-4 text-gray-600">Mission, Vision & Values</Link>
                  <Link to="/chairman-message" className="pl-4 text-gray-600">Chairman/MD Message</Link>
                  <Link to="/board-of-director" className="pl-4 text-gray-600">Board of Director</Link>
                </div>

                <Link to="/our-service" className="text-lg font-semibold border-b pb-2">Our Service</Link>

                <div className="flex flex-col gap-2">
                  <span className="text-sm font-bold text-gray-400 uppercase tracking-wider">Products</span>
                  
                  <div className="pl-4 flex flex-col gap-1">
                    <span className="text-xs font-bold text-gray-400 uppercase">Knit</span>
                    <Link to="/knit-mens" className="pl-2 text-gray-600">Men's</Link>
                    <Link to="/knit-womens" className="pl-2 text-gray-600">Women's</Link>
                    <Link to="/knit-kids" className="pl-2 text-gray-600">Kid's</Link>
                  </div>

                  <div className="pl-4 flex flex-col gap-1">
                    <span className="text-xs font-bold text-gray-400 uppercase">Woven</span>
                    <Link to="/woven-mens" className="pl-2 text-gray-600">Men's</Link>
                    <Link to="/woven-womens" className="pl-2 text-gray-600">Women's</Link>
                    <Link to="/woven-kids" className="pl-2 text-gray-600">Kid's</Link>
                  </div>

                  <div className="pl-4 flex flex-col gap-1">
                    <span className="text-xs font-bold text-gray-400 uppercase">Sweater</span>
                    <Link to="/sweater-mens" className="pl-2 text-gray-600">Men's</Link>
                    <Link to="/sweater-womens" className="pl-2 text-gray-600">Women's</Link>
                    <Link to="/sweater-kids" className="pl-2 text-gray-600">Kid's</Link>
                  </div>

                  <Link to="/denim" className="pl-4 text-gray-600">Denim</Link>
                </div>

                <Link to="/contact-us" className="text-lg font-semibold border-b pb-2">Contact</Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
