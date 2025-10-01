"use client"
import React, { useState } from 'react'
import { BiSearch } from 'react-icons/bi'

const SearchBar = () => {
    const[query,setQuery] = useState("")

    const handlerSearch =(e: React.FormEvent) =>{
        e.preventDefault();
        alert("Mau Cari Barng Apa" + query);
    };

  return (
    <form className='flex flex-row w-full text-black' onSubmit={handlerSearch}>
    <input 
    type='text' 
    placeholder='Khilaf Apa Hari Ini?' 
    className='w-full py-1.5 px-5 border-[1px] border-r-0 border-[#3333333c] rounded-l-md'
    value={query}
    onChange={(e) => setQuery(e.target.value)}/>
    
     <button 
      type='button' 
      className='bg-[#FC4C02] px-2.5 rounded-r-md'>
        <BiSearch 
            size={25} 
            className='text-white'/>
     </button>
    </form>
  )
}

export default SearchBar
