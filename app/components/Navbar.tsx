"use client"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import logo from "@/public/logo.png"
import desktopLogo from "@/public/desktopLogo.svg"

export default function Navbar(){
    const pathname = usePathname();

    return (
        <nav className='py-[0.6rem] text-[#606060] font-semibold flex justify-between items-center lg: px-[2.5rem]  lg:w-[100%] lg:top-0 lg:left-0 lg:bg-[#FFFFFF]'>
          <Link href="/">
          <Image
            src={logo}
            alt='Логотип'
            className='lg:hidden'
          />
          <Image
            src={desktopLogo}
            alt='Логотип'
            className='hidden lg:inline w-[15rem]'
          />
          </Link>
          
          <ul className='flex gap-[2.5rem] '>
            <li className={`${pathname === '/3d-models' ? "underlinePath" : null}`}><Link href="/3d-models">3D MODELS</Link></li> 
            <li className={`${pathname === '/about' ? "underlinePath" : null}`}> <Link href='/about'>ABOUT</Link></li>
          </ul>
        </nav>
    )
}

