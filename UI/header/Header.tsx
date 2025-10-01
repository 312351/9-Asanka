"use client"
import { handler } from 'next/dist/build/templates/app-page'
import Image from 'next/image'
import React from 'react'
import { useEffect,useRef,useState } from 'react'
import SearchBar from '../Search/SearchBar'

const Header = () => {
    const headerRef = useRef<HTMLDivElement>(null)
const [isScrolled,setIsScrolled] = useState(false)

useEffect(() =>{
      function handleScroll() {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    }
    window.addEventListener("scroll",handleScroll)
    return () => window.removeEventListener("scroll",handleScroll)
},[]);
  return (
    <div className='w-full min-h-[10vh] bg-white relative'>
        <header 
        ref={headerRef}
        className={`${isScrolled? "fixed bg-black" :""} w-full min-h-[10vh] px-14 flex flex-row justify-center items-center bg-white z-50`}>
            <div className=''>
                <Image src={'/Header/IconyaKyou.png'} alt='' width={175} height={50}/>
            </div>
            <div className='flex w-full h-full justify-center items-center'>
                <SearchBar/> 
            </div>
        </header>
    </div>
  )
}

export default Header
