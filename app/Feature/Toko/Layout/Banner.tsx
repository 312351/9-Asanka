"use client"
import { data } from 'framer-motion/client'
import Image from 'next/image'
import React from 'react'
import { useEffect,useState } from 'react'


const Banner = () => {
  const [images, setImages] = useState<string[]>([]);

  useEffect(() => {
    fetch("/api/images")
      .then((res) => res.json())
      .then((data) => {
        console.log("Data received from server:", data); // 🔹 cek client
        setImages(data);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
   <section className='w-full min-h-[50] bg-[#83230E] py-5'>
        <div className='w-full min-h-[15vh] overflow-auto flex flex-row'>
            <div className='aspect-[5/4] w-[25vw] bg-white relative overflow-hidden flex-nowrap'>
              {images.map((src, i) => (
                <Image key={i} src={src} alt={`img-${i}`} width={200} height={200}/>
              ))}
            </div>
        </div>
   </section>
  )
}

export default Banner
