"use client"
import React, { useState } from 'react'
import { BiLogoFacebook } from 'react-icons/bi'
import Link from 'next/link'
import { useRouter } from 'next/navigation'   // pakai ini, bukan 'next/router'

const Register = () => {
  const [formData, setFormData] = useState({
    fullname: '',
    email: '',
    username: '',
    password: '',
    birth_date: ''
  });

  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch("/api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        alert("Pengguna berhasil ditambahkan!");
        setFormData({ fullname: "", email: "", username: "", password: "", birth_date: "" });
        router.push("/dashboard"); // redirect setelah sukses
      } else {
        const err = await res.json();
        alert("Gagal menambahkan pengguna: " + err.error);
      }
    } catch (error) {
      console.error("Error submit:", error);
      alert("Terjadi kesalahan!");
    }
  };

  return (
    <div className="w-full h-full flex-col space-y-[25px] p-5">
      {/* Bagian Button Register Facebook */}
      <div className="w-full flex flex-row gap-x-4 justify-center items-center text-black">
        <hr className="w-full h-[2px] bg-black" />
        <p>Or</p>
        <hr className="w-full h-[2px] bg-black" />
      </div>

      {/* Form Register */}
      <form onSubmit={handleSubmit}  className='text-black border-0 border-[#0000]'>
        <div className="w-full flex flex-col ">
          <label htmlFor="fullname" className="text-black opacity-35">Full Name</label>
          <input
            type="text"
            name="fullname"
            value={formData.fullname}
            onChange={handleChange}
            required
            className="border-[1px] py-3 px-3 rounded-md"
          />
        </div>

        <div className="w-full flex flex-col">
          <label htmlFor="email" className="text-black opacity-35">Email</label>
          <input
            type="text"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="border-[1px] py-3 px-3 rounded-md"
          />
        </div>

        <div className="w-full flex flex-col">
          <label htmlFor="username" className="text-black opacity-35">Username</label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
            className="border-[1px] py-3 px-3 rounded-md"
          />
        </div>

        <div className="w-full flex flex-col">
          <label htmlFor="password" className="text-black opacity-35">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            className="border-[1px] py-3 px-3 rounded-md"
          />
        </div>

        <div className="w-full flex flex-col">
          <label htmlFor="birth_date" className="text-black opacity-35">Birth Date</label>
          <input
            type="date"
            name="birth_date"
            value={formData.birth_date}
            onChange={handleChange}
            required
            className="border-[1px] py-3 px-3 rounded-md"
          />
        </div>

        <button
          type="submit"
          className="w-full min-h-[55px] rounded-md bg-[#FC4C02] p-3 flex justify-center items-center cursor-pointer"
        >
          <span className="font-bold text-white">Register</span>
        </button>
      </form>

      <div className="w-full flex justify-center items-center text-[#FC4C02] hover:underline">
        <Link href={'/Auth/Login'}>Already have an account? Click here!</Link>
      </div>
    </div>
  );
};

export default Register;
