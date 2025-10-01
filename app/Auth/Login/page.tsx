import React from 'react'
import Image from 'next/image'
import Login from '@/Auth/Form-Login/login'
      
const page = () => {
  return (
    <div className='w-full min-h-screen bg-white lg:bg-[#ececec] flex flex-col justify-center items-center font-nunito'>
          <div className='w-[500px] mx-auto h-auto flex flex-col gap-y-5 py-8'>
              <div className='w-auto h-auto flex flex-col items-center gap-y-5'>
                  <Image src="/Kyou_Icon/kyou_icon.png" alt='' width={100} height={40}/>
                  <p className='text-[15px] opacity-50 text-black'>Explore your Hobby with Kyou!</p>
              </div>
              <div className='w-full lg:bg-white border-[#00000047] rounded-md p-3 lg:shadow-2xl mx-auto'>
                  <Login/>
              </div>
          </div>  

    </div>
  )
}

export default page
