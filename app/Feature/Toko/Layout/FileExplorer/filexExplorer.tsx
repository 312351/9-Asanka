"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AiOutlineFolder,
  AiOutlineFile,
  AiOutlineArrowLeft,
  AiOutlinePlus,
  AiOutlineUpload,
  AiOutlineDelete,
  AiOutlineCheckCircle,
} from "react-icons/ai";

type FileItem = {
  name: string;
  type: "file" | "folder";
  path: string;
};

export default function Explorer() {
  const [items, setItems] = useState<FileItem[]>([]);
  const [currentPath, setCurrentPath] = useState<string>("");
  const [creating, setCreating] = useState<boolean>(false);
  const [newFolderName, setNewFolderName] = useState<string>("");
  const [uploading, setUploading] = useState<boolean>(false);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchFolder = async (folder: string = "") => {
    const res = await fetch(`/api/explorer?folder=${folder}`);
    const data = await res.json();
    if (data.items) {
      setItems(data.items);
      setCurrentPath(folder);
      setSelected(new Set());
    }
  };

  useEffect(() => {
    fetchFolder();
  }, []);

  const handleOpenFolder = (path: string) => {
    fetchFolder(path);
  };

  const handleGoBack = () => {
    if (!currentPath) return;
    const parts = currentPath.split("/");
    parts.pop();
    fetchFolder(parts.join("/"));
  };

  // 🆕 BUAT FOLDER
  const handleCreateFolder = async () => {
    if (!newFolderName.trim()) return;
    const res = await fetch("/api/explorer", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ folder: currentPath, name: newFolderName }),
    });
    const data = await res.json();

    if (data.success) {
      setCreating(false);
      setNewFolderName("");
      fetchFolder(currentPath);
    } else {
      alert(data.error || "Gagal membuat folder");
    }
  };

  // 📤 UPLOAD FILE
  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    setUploading(true);

    for (let i = 0; i < files.length; i++) {
      const formData = new FormData();
      formData.append("file", files[i]);
      formData.append("folder", currentPath);

      try {
        const res = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });
        const data = await res.json();
        if (data.url) {
          fetchFolder(currentPath);
        }
      } catch (err) {
        console.error("Upload error:", err);
      }
    }

    setUploading(false);
  };

  // 🗑️ DELETE FILE/FOLDER
  const handleDelete = async () => {
    if (selected.size === 0) return alert("Belum ada yang dipilih!");
    const confirmDelete = confirm(`Hapus ${selected.size} item terpilih?`);
    if (!confirmDelete) return;

    try {
      const res = await fetch("/api/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ paths: Array.from(selected) }),
      });

      const data = await res.json();
      if (data.success) {
        alert("Berhasil dihapus!");
        fetchFolder(currentPath);
      } else {
        alert("Gagal menghapus file/folder");
      }
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  // SELECT FILE/FOLDER
  const toggleSelect = (path: string) => {
    setSelected((prev) => {
      const newSet = new Set(prev);
      newSet.has(path) ? newSet.delete(path) : newSet.add(path);
      return newSet;
    });
  };

  const isImage = (filename: string) => /\.(png|jpg|jpeg|gif|webp)$/i.test(filename);

  return (
    <div className="p-4 space-y-4">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">📁 Public Explorer</h2>
        <div className="flex items-center gap-2">
          {currentPath && (
            <button
              onClick={handleGoBack}
              className="flex items-center gap-1 text-sm text-blue-600 hover:underline"
            >
              <AiOutlineArrowLeft /> Kembali
            </button>
          )}
          <button
            onClick={() => setCreating(true)}
            className="flex items-center gap-1 bg-blue-600 text-white text-sm px-3 py-1.5 rounded hover:bg-blue-700 transition"
          >
            <AiOutlinePlus /> Folder Baru
          </button>
          <button
            onClick={handleUploadClick}
            disabled={uploading}
            className="flex items-center gap-1 bg-green-600 text-white text-sm px-3 py-1.5 rounded hover:bg-green-700 transition disabled:opacity-50"
          >
            <AiOutlineUpload /> {uploading ? "Uploading..." : "Upload Gambar"}
          </button>
          <button
            onClick={handleDelete}
            disabled={selected.size === 0}
            className="flex items-center gap-1 bg-red-600 text-white text-sm px-3 py-1.5 rounded hover:bg-red-700 transition disabled:opacity-50"
          >
            <AiOutlineDelete /> Hapus Terpilih
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      </div>

      {/* INPUT FOLDER BARU */}
      {creating && (
        <div className="flex items-center gap-2 mt-2">
          <input
            type="text"
            placeholder="Nama folder..."
            value={newFolderName}
            onChange={(e) => setNewFolderName(e.target.value)}
            className="border border-gray-300 rounded px-2 py-1 text-sm w-48"
          />
          <button
            onClick={handleCreateFolder}
            className="bg-green-600 text-white text-sm px-3 py-1 rounded hover:bg-green-700"
          >
            Simpan
          </button>
          <button
            onClick={() => {
              setCreating(false);
              setNewFolderName("");
            }}
            className="text-gray-500 text-sm hover:underline"
          >
            Batal
          </button>
        </div>
      )}

      <p className="text-gray-500 text-sm">Path: /public/{currentPath || ""}</p>

      {/* LIST FILE/FOLDER */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4">
        {items.map((item) => {
          const isSelected = selected.has(item.path);
          return (
            <div
              key={item.path}
              onClick={() =>
                item.type === "folder" ? handleOpenFolder(item.path) : null
              }
              className={`relative flex flex-col items-center justify-center border rounded-lg p-3 cursor-pointer hover:bg-gray-100 transition ${
                isSelected ? "border-2 border-blue-500 bg-blue-50" : ""
              }`}
            >
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  toggleSelect(item.path);
                }}
                className="absolute top-2 right-2 text-blue-500"
              >
                {isSelected ? <AiOutlineCheckCircle size={20} /> : <div className="w-5 h-5 border border-gray-300 rounded-full"></div>}
              </div>

              {item.type === "folder" ? (
                <AiOutlineFolder size={40} className="text-yellow-500" />
              ) : isImage(item.name) ? (
                <div className="relative w-20 h-20">
                  <Image
                    src={`/${item.path}`}
                    alt={item.name}
                    fill
                    className="object-cover rounded"
                  />
                </div>
              ) : (
                <AiOutlineFile size={35} className="text-gray-400" />
              )}
              <p className="text-xs text-center mt-2 truncate w-full">{item.name}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
