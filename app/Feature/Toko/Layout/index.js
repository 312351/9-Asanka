"use client"
import { useEffect, useState } from "react";

export default function BannerList() {
  const [banners, setBanners] = useState([]);

  useEffect(() => {
    fetch("/api/banner")
      .then(res => res.json())
      .then(data => setBanners(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1>Banner Gallery</h1>
      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        {banners.length === 0 && <p>Loading banners...</p>}
        {banners.map((src, idx) => (
          <img key={idx} src={src} alt={`Banner ${idx + 1}`} width="200" />
        ))}
      </div>
    </div>
  );
}
