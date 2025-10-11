'use client'
import React, { useState, useEffect, ChangeEvent } from 'react'
import { Maximize, X, Trash2, Plus } from "lucide-react"
import { BiLeftArrowAlt } from 'react-icons/bi'
import Image from 'next/image'

interface ImageStorageProps {
  onClose?: () => void
  onBack?: () => void
}

const LOCAL_KEY = "image_storage_data"

const ImageStorage: React.FC<ImageStorageProps> = ({ onClose, onBack }) => {
  const [isMaximized, setIsMaximized] = useState(false)
  const [images, setImages] = useState<string[]>([])

  // ✅ Load gambar dari localStorage saat komponen pertama kali dirender
  useEffect(() => {
    const saved = localStorage.getItem(LOCAL_KEY)
    if (saved) {
      try {
        setImages(JSON.parse(saved))
      } catch {
        console.error("Gagal memuat gambar dari localStorage.")
      }
    }
  }, [])

  // ✅ Simpan gambar setiap kali `images` berubah
  useEffect(() => {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(images))
  }, [images])

  // ✅ Menangani input file → ubah ke Base64 agar bisa disimpan
  const handleAddImage = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files) return

    Array.from(files).forEach((file) => {
      const reader = new FileReader()
      reader.onload = () => {
        if (reader.result) {
          setImages((prev) => [...prev, reader.result as string])
        }
      }
      reader.readAsDataURL(file) // Simpan dalam format Base64
    })
  }

  // ✅ Hapus gambar berdasarkan index
  const handleDeleteImage = (index: number) => {
    const updated = images.filter((_, i) => i !== index)
    setImages(updated)
  }

  return (
    <div
      className={`${
        isMaximized ? 'w-[90vw] h-[85vh]' : 'w-[75vw] h-[50vh]'
      } bg-white rounded-xl shadow-xl border transition-all duration-300 ease-in-out flex flex-col`}
    >
      {/* === HEADER === */}
      <div className="w-full border-b-2 flex justify-between items-center px-4 py-2">
        <div
          onClick={onBack}
          className="flex items-center gap-2 cursor-pointer hover:text-[#FC4C02] transition-colors"
        >
          <BiLeftArrowAlt size={26} />
          <p className="text-[18px] font-semibold">Back</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsMaximized(!isMaximized)}
            className="hover:bg-gray-100 p-2 rounded-full transition-colors"
            title={isMaximized ? 'Minimize' : 'Maximize'}
          >
            <Maximize size={22} />
          </button>
          <button
            onClick={onClose}
            className="hover:bg-red-100 p-2 rounded-full transition-colors"
            title="Close"
          >
            <X size={22} />
          </button>
        </div>
      </div>

      {/* === KONTEN === */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="flex justify-between items-center mb-3">
          <p className="text-lg font-semibold text-gray-700">Image Storage</p>

          {/* Tombol tambah gambar */}
          <label className="flex items-center gap-2 px-3 py-2 bg-[#FC4C02] text-white rounded-lg cursor-pointer hover:bg-[#e04302] transition">
            <Plus size={18} />
            <span>Add Image</span>
            <input
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={handleAddImage}
            />
          </label>
        </div>

        {/* Grid gambar */}
        {images.length === 0 ? (
          <div className="w-full h-[30vh] flex items-center justify-center text-gray-400">
            <p>No images added yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {images.map((img, index) => (
              <div
                key={index}
                className="relative w-full aspect-square bg-gray-100 rounded-lg overflow-hidden group"
              >
                <Image
                  src={img}
                  alt={`Uploaded ${index}`}
                  fill
                  className="object-cover"
                />

                {/* Tombol hapus */}
                <button
                  onClick={() => handleDeleteImage(index)}
                  className="absolute top-2 right-2 bg-white/80 hover:bg-red-500 hover:text-white text-red-500 rounded-full p-1 opacity-0 group-hover:opacity-100 transition"
                  title="Delete"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default ImageStorage
