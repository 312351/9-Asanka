"use client"
// pages/HomePage.jsx
import { useEffect, useState } from "react";
import Image from "next/image";

function ImageGrid({ images }) {
  return (
    <div className="flex gap-4 flex-wrap">
      {images.map((src, i) => (
        <div
          key={i}
          className="aspect-[5/4] w-[25vw] bg-white relative overflow-hidden flex-nowrap"
        >
          <Image src={src} alt={`img-${i}`} fill className="object-cover" />
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  const [images, setImages] = useState([]);

  useEffect(() => {
    fetch("/api/banner")
      .then(res => res.json())
      .then(data => setImages(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Gallery</h1>
      <ImageGrid images={images} />
    </div>
  );
}
