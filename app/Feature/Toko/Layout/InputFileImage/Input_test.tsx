"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { AiOutlinePlus } from "react-icons/ai";

export default function Input_test() {
  const [images, setImages] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // buka file explorer
  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  // upload file ke /api/upload
  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;

    setUploading(true);

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const formData = new FormData();
      formData.append("file", file);

      try {
        const res = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });

        // pastikan respon valid
        if (!res.ok) {
          console.error("Upload failed:", await res.text());
          continue;
        }

        const data = await res.json();
        if (data.url) {
          setImages((prev) => [...prev, data.url]);
        }
      } catch (err) {
        console.error("Upload error:", err);
      }
    }

    setUploading(false);
  };

  return (
    <div className="flex flex-wrap gap-3">
      {/* Tombol + */}
      <button
        onClick={handleButtonClick}
        disabled={uploading}
        className="w-32 h-32 border-2 border-dashed border-gray-400 rounded-lg flex items-center justify-center hover:bg-gray-100 transition relative"
      >
        {uploading ? (
          <span className="text-sm text-gray-500">Uploading...</span>
        ) : (
          <AiOutlinePlus size={40} className="text-gray-500" />
        )}
      </button>

      {/* Input file (disembunyikan) */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Preview gambar */}
      {images.map((src, i) => (
        <div
          key={i}
          className="relative w-32 h-32 rounded-lg overflow-hidden border border-gray-300"
        >
          <Image
            src={src}
            alt={`uploaded-${i}`}
            fill
            className="object-cover"
          />
        </div>
      ))}
    </div>
  );
}
