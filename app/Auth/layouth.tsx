import React from 'react'
import Image from 'next/image'
import Register from '@/Auth/Form-register/Register'
const AuthLayout = ({Children}:{Children:React.ReactNode}) => {
return(
    <div className='w-[500px] mx-auto h-auto flex flex-col gap-y-5 py-8 bg-white'>
        <div className='w-auto h-auto flex flex-col items-center gap-y-5'>
            <Image src="/Kyou_Icon/kyou_icon.png" alt='' width={100} height={40}/>
            <p className='text-[25px] opacity-50 text-black'>Let&apos;s Start your Hobby Journey!</p>
        </div>
        <div className='w-full lg:bg-white lg:border-[0.5px] tw-border-[#00000047] rounded-md p-3 lg:shadow-2xl mx-auto'>
            <Register/>
        </div>
    </div>  
  )
}

export default AuthLayout
