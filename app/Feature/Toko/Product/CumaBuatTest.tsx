'use client'
import React, { useState, useEffect } from 'react'
import { Plus } from 'lucide-react'

const AddItemPreview = () => {
  const [animeData, setAnimeData] = useState<{ [key: string]: string[] }>({})
  const [selectedSeries, setSelectedSeries] = useState<string | null>(null)
  const [newSeries, setNewSeries] = useState('')
  const [newChar, setNewChar] = useState('')
  const [isSeriesOpen, setIsSeriesOpen] = useState(false)
  const [isCharOpen, setIsCharOpen] = useState(false)

  // 🧠 Ambil data dari localStorage saat pertama kali
  useEffect(() => {
    const stored = localStorage.getItem('animeSeries')
    if (stored) {
      setAnimeData(JSON.parse(stored))
    } else {
      // Default data
      setAnimeData({
        Naruto: ['Naruto', 'Sasuke', 'Sakura', 'Kakashi'],
        OnePiece: ['Luffy', 'Zoro', 'Nami', 'Sanji'],
        Frieren: ['Frieren', 'Himmel', 'Stark', 'Fern'],
      })
    }
  }, [])

  // 💾 Simpan ke localStorage setiap kali animeData berubah
  useEffect(() => {
    localStorage.setItem('animeSeries', JSON.stringify(animeData))
  }, [animeData])

  // ➕ Tambah series baru
  const handleAddSeries = () => {
    if (!newSeries.trim()) return
    if (animeData[newSeries]) {
      alert('Series sudah ada!')
      return
    }
    setAnimeData({ ...animeData, [newSeries]: [] })
    setNewSeries('')
  }

  // ➕ Tambah karakter ke series aktif
  const handleAddCharacter = () => {
    if (!selectedSeries) {
      alert('Pilih series dulu!')
      return
    }
    if (!newChar.trim()) return

    const updated = {
      ...animeData,
      [selectedSeries]: [...animeData[selectedSeries], newChar],
    }
    setAnimeData(updated)
    setNewChar('')
  }

  return (
    <div className="w-full min-h-screen bg-white flex flex-col items-center py-10 text-black">
      <p className="text-[30px] font-bold mb-6">📺 Manage Anime Series & Characters</p>

      {/* === Tambah Series Baru === */}
      <div className="w-[400px] bg-gray-100 rounded-lg p-4 shadow-md mb-6">
        <p className="text-lg font-semibold mb-2">Tambah Series Baru</p>
        <div className="flex gap-2">
          <input
            type="text"
            value={newSeries}
            onChange={(e) => setNewSeries(e.target.value)}
            placeholder="Masukkan nama series..."
            className="flex-1 px-3 py-2 bg-white border border-gray-300 rounded-md focus:outline-none"
          />
          <button
            onClick={handleAddSeries}
            className="p-3 rounded-md border border-[#FC4C02] text-[#FC4C02]
                       hover:bg-[#FC4C02] hover:text-white transition-all duration-300 ease-in-out"
          >
            <Plus size={18} />
          </button>
        </div>
      </div>

      {/* === Pilih Series === */}
      <div className="w-[400px] bg-gray-100 rounded-lg p-4 shadow-md mb-6">
        <p className="text-lg font-semibold mb-2">Pilih Series</p>
        <button
          onClick={() => setIsSeriesOpen(!isSeriesOpen)}
          className="w-full px-3 py-2 bg-gray-800 text-white rounded-md text-left"
        >
          {selectedSeries || 'Pilih Series'}
        </button>

        {isSeriesOpen && (
          <div className="mt-1 w-full bg-gray-700 rounded-md shadow-md max-h-[150px] overflow-y-auto">
            {Object.keys(animeData).map((series) => (
              <div
                key={series}
                onClick={() => {
                  setSelectedSeries(series)
                  setIsSeriesOpen(false)
                  setIsCharOpen(true)
                }}
                className="px-3 py-2 hover:bg-gray-600 cursor-pointer text-white"
              >
                {series}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* === Daftar Karakter Berdasarkan Series === */}
      {selectedSeries && (
        <div className="w-[400px] bg-gray-100 rounded-lg p-4 shadow-md">
          <p className="text-lg font-semibold mb-2">
            Karakter dari <span className="text-[#FC4C02]">{selectedSeries}</span>
          </p>

          {/* Input Tambah Character */}
          <div className="flex gap-2 mb-3">
            <input
              type="text"
              value={newChar}
              onChange={(e) => setNewChar(e.target.value)}
              placeholder="Tambah karakter baru..."
              className="flex-1 px-3 py-2 bg-white border border-gray-300 rounded-md focus:outline-none"
            />
            <button
              onClick={handleAddCharacter}
              className="p-3 rounded-md border border-[#FC4C02] text-[#FC4C02]
                         hover:bg-[#FC4C02] hover:text-white transition-all duration-300 ease-in-out"
            >
              <Plus size={18} />
            </button>
          </div>

          {/* List Karakter */}
          <div className="bg-white rounded-md border border-gray-200 p-3 space-y-1 max-h-[150px] overflow-y-auto">
            {animeData[selectedSeries].length > 0 ? (
              animeData[selectedSeries].map((char, index) => (
                <div key={index} className="py-1 px-2 border-b border-gray-100">
                  {char}
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-sm">Belum ada karakter.</p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default AddItemPreview
