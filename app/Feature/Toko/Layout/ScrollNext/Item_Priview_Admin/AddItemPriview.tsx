"use client";

import React, { useEffect, useState } from "react";
import Additem from "./Additem";
import Image from "next/image";
import { BiImageAdd } from "react-icons/bi";
import ImageStorage from "@/app/Feature/ImageLocalStorage/ImageStorage";
import { Pen, Plus, X, Trash2 } from "lucide-react";

const AddItemPreview = () => {
  const [isAddOverlayOpen, setAddOverlayOpen] = useState(false);
  const [isImageStorageOpen, setImageStorageOpen] = useState(false);
  const [IsAnimOverlay, SetIsAnimOverlay] = useState<string | null>(null);

  const [selectedSeries, setSelectedSeries] = useState<string | null>(null);
  const [selectedChar, setSelectedChar] = useState<string | null>(null);
  const [animeData, setAnimeData] = useState<{ [key: string]: string[] }>({});
  const [newSeries, setNewSeries] = useState("");
  const [newChar, setNewChar] = useState("");
  const [itemName, setItemName] = useState("");
  const [items, setItems] = useState<any[]>([]);

  // 🔸 Ambil data series dari localStorage
  useEffect(() => {
    const stored = localStorage.getItem("animeSeries");
    if (stored) {
      setAnimeData(JSON.parse(stored));
    } else {
      setAnimeData({
        Naruto: ["Naruto", "Sasuke", "Sakura", "Kakashi"],
        OnePiece: ["Luffy", "Zoro", "Nami", "Sanji"],
        Frieren: ["Frieren", "Himmel", "Stark", "Fern"],
      });
    }
  }, []);

  // 🔸 Simpan data series ke localStorage setiap ada perubahan
  useEffect(() => {
    localStorage.setItem("animeSeries", JSON.stringify(animeData));
  }, [animeData]);

  // 🔸 Ambil dan simpan item
  useEffect(() => {
    const storedItems = localStorage.getItem("animeItems");
    if (storedItems) setItems(JSON.parse(storedItems));
  }, []);

  useEffect(() => {
    localStorage.setItem("animeItems", JSON.stringify(items));
  }, [items]);

  // ➕ Tambah series baru
  const handleAddSeries = () => {
    if (!newSeries.trim()) return;
    if (animeData[newSeries]) {
      alert("Series sudah ada!");
      return;
    }
    setAnimeData({ ...animeData, [newSeries]: [] });
    setNewSeries("");
  };

  // ❌ Hapus series dengan konfirmasi
  const handleDeleteSeries = (series: string) => {
    const confirmDelete = window.confirm(
      `Apakah Anda yakin ingin menghapus series "${series}" beserta seluruh karakter di dalamnya?`
    );
    if (!confirmDelete) return;
    const updated = { ...animeData };
    delete updated[series];
    setAnimeData(updated);
    if (selectedSeries === series) setSelectedSeries(null);
  };

  // ➕ Tambah karakter baru
  const handleAddCharacter = () => {
    if (!selectedSeries) return alert("Pilih series dulu!");
    if (!newChar.trim()) return;

    setAnimeData({
      ...animeData,
      [selectedSeries]: [...animeData[selectedSeries], newChar],
    });
    setNewChar("");
  };

  // ❌ Hapus karakter
  const handleDeleteCharacter = (char: string) => {
    if (!selectedSeries) return;
    const confirmDelete = window.confirm(
      `Apakah Anda yakin ingin menghapus karakter "${char}" dari series "${selectedSeries}"?`
    );
    if (!confirmDelete) return;

    const updatedChars = animeData[selectedSeries].filter((c) => c !== char);
    setAnimeData({ ...animeData, [selectedSeries]: updatedChars });
  };

  // ➕ Tambah item baru
  const handleAddItem = () => {
    if (!itemName.trim()) return alert("Masukkan nama item!");
    if (!selectedSeries) return alert("Pilih series terlebih dahulu!");
    if (!selectedChar) return alert("Pilih karakter terlebih dahulu!");

    const newItem = {
      id: Date.now(),
      name: itemName,
      series: selectedSeries,
      character: selectedChar,
      image: "/Display/Display (1.).png",
    };

    setItems([...items, newItem]);
    setItemName("");
    setSelectedSeries(null);
    setSelectedChar(null);
    setAddOverlayOpen(false);
    alert("Item berhasil ditambahkan!");
  };

  // ❌ Hapus item dengan konfirmasi
  const handleDeleteItem = (id: number) => {
    const confirmDelete = window.confirm("Apakah Anda yakin ingin menghapus item ini?");
    if (!confirmDelete) return;
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <div className="w-full min-h-screen bg-white relative">
      {/* Header */}
      <div className="max-w-[1580px] mx-auto h-[15vh] flex flex-col text-black justify-center items-center">
        <p className="text-[35px] font-bold">Kyou Hobby</p>
      </div>

      {/* Tombol Add */}
      <div className="max-w-[1580px] h-auto flex justify-end text-black mx-auto mb-4">
        <button
          onClick={() => setAddOverlayOpen(true)}
          className="py-4 px-6 bg-[#FC4C02] text-white text-[20px] rounded-lg hover:bg-[#e04302] transition-all duration-200"
        >
          Add Item
        </button>
      </div>

      {/* Daftar Item */}
      <div className="max-w-[1580px] mx-auto shadow-2xl border-[2.5px] overflow-y-auto p-4 space-y-3 min-h-[70vh]">
        {items.length > 0 ? (
          items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between p-4 border rounded-lg bg-gray-50 hover:shadow-md transition-all duration-200"
            >
              <div>
                <p className="text-lg font-semibold text-black">{item.name}</p>
                <p className="text-gray-600 text-sm">
                  {item.series} — {item.character}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={80}
                  height={80}
                  className="rounded-md object-cover"
                />
                <Trash2
                  className="text-red-500 cursor-pointer hover:text-red-700 transition-all"
                  onClick={() => handleDeleteItem(item.id)}
                />
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500">Belum ada item.</p>
        )}
      </div>

      {/* === Overlay Add Item === */}
      {isAddOverlayOpen && (
        <div className="fixed inset-0 flex justify-center items-center bg-black/40 backdrop-blur-sm z-40 text-[#FC4C02]">
          <div className="w-[50vw] h-[75vh] bg-white rounded-xl shadow-lg p-6 relative">
            <p className="text-2xl font-bold mb-4 text-center text-black">Add Item</p>

            <button
              onClick={() => setAddOverlayOpen(false)}
              className="absolute top-3 right-3 text-black text-lg hover:text-red-600"
            >
              ✕
            </button>

            <div className="w-full h-[55vh] grid grid-cols-2 gap-5">
              {/* Gambar */}
              <div className="w-full h-[55vh] flex flex-col">
                <div className="relative w-[20vw] h-[30vh] bg-gray-200 rounded-lg overflow-hidden">
                  <Image
                    src="/Display/Display (1.).png"
                    alt="Main display"
                    fill
                    className="object-cover"
                  />
                  <div
                    onClick={() => setImageStorageOpen(true)}
                    className="absolute inset-0 bg-[#48444457] opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-white cursor-pointer"
                  >
                    <BiImageAdd size={50} />
                  </div>
                </div>
              </div>

              {/* Input */}
              <div>
                {/* Nama Item */}
                <div className="flex flex-col items-start py-3">
                  <p className="text-lg font-semibold text-black">Nama Item</p>
                  <input
                    type="text"
                    placeholder="Masukkan nama item"
                    value={itemName}
                    onChange={(e) => setItemName(e.target.value)}
                    className="p-3 w-[20vw] border rounded-md"
                  />
                </div>

                {/* Dropdown Series & Char */}
                <div className="w-full flex flex-row items-end gap-3">
                  <section className="w-[10vw]">
                    <label className="text-black font-semibold">Series</label>
                    <select
                      value={selectedSeries || ""}
                      onChange={(e) => {
                        setSelectedSeries(e.target.value);
                        setSelectedChar(null);
                      }}
                      className="p-3 w-full border rounded-md"
                    >
                      <option value="">-- Pilih Series --</option>
                      {Object.keys(animeData).map((series) => (
                        <option key={series} value={series}>
                          {series}
                        </option>
                      ))}
                    </select>
                  </section>

                  <section className="w-[10vw]">
                    <label className="text-black font-semibold">Nama Char</label>
                    <select
                      disabled={!selectedSeries}
                      value={selectedChar || ""}
                      onChange={(e) => setSelectedChar(e.target.value)}
                      className="p-3 w-full border rounded-md"
                    >
                      <option value="">
                        {selectedSeries ? "-- Pilih Character --" : "Pilih series dulu"}
                      </option>
                      {selectedSeries &&
                        animeData[selectedSeries]?.map((char, index) => (
                          <option key={index} value={char}>
                            {char}
                          </option>
                        ))}
                    </select>
                  </section>

                  {/* Tombol Edit */}
                  <div className="relative group inline-block">
                    <button
                      onClick={() => SetIsAnimOverlay("Series_Char")}
                      className="h-[4.5vh] px-2 hover:bg-[#FC4C02] hover:text-white transition-all duration-150 rounded-md ease-in cursor-pointer"
                    >
                      <Pen />
                    </button>
                    <span className="absolute left-full top-1/2 -translate-y-1/2 ml-2 px-2 py-1 text-xs text-white bg-black rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
                      Edit
                    </span>
                  </div>
                </div>

                {/* Tombol Simpan Item */}
                <button
                  onClick={handleAddItem}
                  className="mt-6 py-3 px-6 bg-[#FC4C02] text-white rounded-md hover:bg-[#e04302] transition-all"
                >
                  Simpan Item
                </button>
              </div>

              {/* Overlay Buat Series & Char */}
              {IsAnimOverlay === "Series_Char" && (
                <div className="absolute z-30 inset-0 w-full h-full flex justify-center items-center bg-[#ffffffc0]">
                  <div className="w-[550px] min-h-[550px] bg-white border rounded-md p-5 space-y-5 relative">
                    <X
                      className="absolute top-3 right-3 cursor-pointer hover:text-red-500 transition-colors duration-200"
                      onClick={() => SetIsAnimOverlay(null)}
                    />

                    <p className="text-center text-lg font-semibold text-black">Buat / Edit Data</p>

                    {/* Tambah Series */}
                    <div className="flex flex-col space-y-2">
                      <label>Tambah Series Baru</label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={newSeries}
                          onChange={(e) => setNewSeries(e.target.value)}
                          placeholder="Nama Series"
                          className="w-full p-3 border rounded-md"
                        />
                        <button
                          onClick={handleAddSeries}
                          className="p-3 bg-[#FC4C02] text-white rounded-md hover:bg-white hover:text-[#FC4C02] border border-[#FC4C02] transition-all"
                        >
                          <Plus />
                        </button>
                      </div>
                    </div>

                    {/* Dropdown Series */}
                    <div className="flex flex-col">
                      <label>Pilih Series yang Ada</label>
                      <div className="flex gap-2">
                        <select
                          value={selectedSeries || ""}
                          onChange={(e) => setSelectedSeries(e.target.value)}
                          className="p-3 border rounded-md w-full"
                        >
                          <option value="">-- Pilih Series --</option>
                          {Object.keys(animeData).map((series) => (
                            <option key={series} value={series}>
                              {series}
                            </option>
                          ))}
                        </select>
                        {selectedSeries && (
                          <button
                            onClick={() => handleDeleteSeries(selectedSeries)}
                            className="p-3 bg-red-500 text-white rounded-md hover:bg-red-600 transition-all"
                          >
                            <Trash2 size={18} />
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Daftar Karakter */}
                    {selectedSeries && (
                      <div>
                        <p className="font-semibold mt-4">
                          Karakter dari {selectedSeries}:
                        </p>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {animeData[selectedSeries]?.map((char, idx) => (
                            <div
                              key={idx}
                              className="flex items-center gap-1 bg-gray-100 border rounded-md px-3 py-1 text-sm"
                            >
                              {char}
                              <X
                                size={14}
                                className="cursor-pointer hover:text-red-500"
                                onClick={() => handleDeleteCharacter(char)}
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Tambah Karakter */}
                    {selectedSeries && (
                      <div className="flex flex-col mt-4">
                        <label>Tambah Karakter Baru</label>
                        <div className="flex gap-2 mt-1">
                          <input
                            type="text"
                            value={newChar}
                            onChange={(e) => setNewChar(e.target.value)}
                            placeholder="Nama karakter"
                            className="w-full p-3 border rounded-md"
                          />
                          <button
                            onClick={handleAddCharacter}
                            className="p-3 bg-[#FC4C02] text-white rounded-md hover:bg-white hover:text-[#FC4C02] border border-[#FC4C02] transition-all"
                          >
                            <Plus />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Overlay Image Storage */}
      {isImageStorageOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <ImageStorage onClose={() => setImageStorageOpen(false)} />
        </div>
      )}
    </div>
  );
};

export default AddItemPreview;
