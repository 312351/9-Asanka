"use client";
import Image from "next/image";
import { useRef, useEffect } from "react";

export default function Home() {
  const ImageBanner = [
    "/Banner/Banner (1).webp",
    "/Banner/Banner (2).webp",
    "/Banner/Banner (3).webp",
    "/Banner/Banner (4).webp",
    "/Banner/Banner (5).webp",
    "/Banner/Banner (6).webp",
    "/Banner/Banner (7).webp",
    "/Banner/Banner (8).webp",
    "/Banner/Banner (9).webp",
    "/Banner/Banner (10).webp",
    "/Banner/Banner (11).webp",
    "/Banner/Banner (12).webp",
    "/Banner/Banner (13).webp",
    "/Banner/Banner (14).webp",
    "/Banner/Banner (15).webp",
    "/Banner/Banner (16).webp",
  ];

  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    let scrollPos = 0;
    const speed = 0.7; // atur kecepatan scroll
    let frameId: number;

    const smoothScroll = () => {
      if (el) {
        scrollPos += speed;
        // reset ke awal saat mencapai ujung kanan
        if (scrollPos >= el.scrollWidth - el.clientWidth) {
          scrollPos = 0;
        }
        el.scrollLeft = scrollPos;
      }
      frameId = requestAnimationFrame(smoothScroll);
    };

    smoothScroll();

    return () => cancelAnimationFrame(frameId);
  }, []);

  return (
    <div
      ref={scrollRef}
      className="
        w-full bg-[#83230E]
        flex gap-4 items-center
        overflow-x-auto overflow-y-hidden
        snap-x snap-mandatory scroll-smooth
        p-5 scrollbar-hide
      "
    >
      {ImageBanner.map((src, index) => (
        <div
          key={index}
          className="
            flex-none w-[25vw] aspect-[12/8]
            bg-white rounded-xl shadow-md overflow-hidden
            snap-center
          "
        >
          <Image
            src={src}
            alt={`banner-${index}`}
            width={800}
            height={500}
            className="object-cover w-full h-full"
            priority={index < 2} // load cepat di awal
          />
        </div>
      ))}
    </div>
  );
}
