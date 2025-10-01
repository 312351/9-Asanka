import React from 'react'
import AuthLayout from '@/app/Auth/layouth'

const page = () => {
  return (
    <div className='w-full min-h-screen bg-white lg:bg-[#ececec] flex flex-col justify-center items-center'>
      <AuthLayout Children/>
    </div>
  )
}

export default page
