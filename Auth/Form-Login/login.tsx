"use client"
import React from 'react'
import { BiLogoFacebook } from 'react-icons/bi'
import { signInCredentials } from '@/lib/Action'
import { useFormState } from 'react-dom'
import Link from 'next/link'
  
  const Login = () => {
       const [state, formAction] =  useFormState(signInCredentials, null);
    return (
        <form action={formAction}className='w-full h-full flex flex-col gap-y-5 p-5 text-black'>
          
          
          <div className='w-full h-full flex flex-col'>
             <label htmlFor="username" className='text-black opacity-35'>Username</label>
              <input type="text" name='username' className=' border-[1px] py-3 px-3 rounded-md'/>
              <div>
                <span>
                    {state?.error?.email}
                </span>
              </div>
          </div>
          <div className='w-full h-full flex flex-col'>
             <label htmlFor="password" className='text-black opacity-35'>Password</label>
              <input type="text" name='password' className=' border-[1px] py-3 px-3 rounded-md' required />
          </div>

          <button type='submit' className='w-full min-h-[35px] rounded-md bg-[#FC4C02] p-3'>
              <div className='w-full h-full justify-center items-center'>
                <span className='font-bold text-white font-nunito'>Sing In</span>
              </div>
          </button>
            <div className='w-full h-full flex flex-col justify-center items-center text-black opacity-50 text-[13px]'>
                <p>Or sign in with the following methods</p>
            </div>
                    <a href="">
          <button type='button' className='w-full min-h-[35px] rounded-md bg-[#465DAA] relative p-3 text-white'>
              <div className='z-0 w-full h-full justify-start items-center flex'>
                 <BiLogoFacebook size={25}/>
              </div>
              <div className='absolute inset-0 font-bold z-10 w-full h-full justify-center items-center flex'>
                 Register With Facebook
                 
              </div>
          </button>
          </a>

          <div className='w-full flex justify-center items-center text-[#FC4C02] hover:underline'><Link href={'/Auth/Register'}>Don&apos;t have an account? Click here!</Link></div>
        </form>
    )
  }

  export default Login
