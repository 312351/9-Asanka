"use client"
import { useState } from "react";

export default function Admin() {
  const [rows, setRows] = useState([
    { id: 1, name: "Mainan Mobil" },
    { id: 2, name: "Boneka" }
  ]);

  const addRow = () => {
    const newRow = { id: rows.length + 1, name: "" };
    setRows([...rows, newRow]); // menambahkan row baru
  };

  const updateRowName = (id, value) => {
    setRows(rows.map(row => (row.id === id ? { ...row, name: value } : row)));
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Admin Panel</h1>
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded mb-4"
        onClick={addRow}
      >
        Tambah Row
      </button>

      {rows.map(row => (
        <div key={row.id} className="mb-2">
          <input
            type="text"
            placeholder="Nama Mainan"
            value={row.name}
            onChange={e => updateRowName(row.id, e.target.value)}
            className="border px-2 py-1"
          />
        </div>
      ))}
    </div>
  );
}
