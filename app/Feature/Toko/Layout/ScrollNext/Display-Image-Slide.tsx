"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { BiChevronLeft, BiChevronRight } from "react-icons/bi";

type Props = {
  ImgList: string[];
};

export default function Display_Image_Slide({ ImgList }: Props) {
  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? ImgList.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % ImgList.length);
  };

  // Auto-slide
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % ImgList.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [ImgList.length]);

  return (
    <div className="relative w-full h-full overflow-hidden rounded-lg flex flex-col gap-y-4 group">
      {/* SLIDES */}
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {ImgList.map((src, i) => (
          <div
            key={i}
            className="relative w-full aspect-[5/2] flex-shrink-0 rounded-lg overflow-hidden"
          >
            <Image
              src={src}
              alt={`slide-${i}`}
              fill
              className="object-cover rounded-lg"
            />
          </div>
        ))}
      </div>

      {/* OVERLAY TOMBOL (di atas semua slide, tidak ikut geser) */}
      <div className="absolute inset-0 z-10 flex justify-between items-center px-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <button
          onClick={prevSlide}
          className="bg-white p-1.5 rounded-full shadow-md hover:bg-[#FC4C02] hover:text-white text-[#FC4C02] transition-colors duration-300 cursor-pointer"
        >
          <BiChevronLeft size={35} />
        </button>
        <button
          onClick={nextSlide}
          className="bg-white p-1.5 rounded-full shadow-md hover:bg-[#FC4C02] hover:text-white text-[#FC4C02] transition-colors duration-300 cursor-pointer"
        >
          <BiChevronRight size={35} />
        </button>
      </div>

      {/* INDICATOR DOTS */}
      <div className="justify-center items-center flex gap-2 mt-2">
        {ImgList.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-3 h-3 rounded-full transition-colors duration-300 ${
              current === i ? "bg-[#FC4C02]" : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
