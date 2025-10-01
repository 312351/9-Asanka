import React from 'react'
import Image from 'next/image'

const HeaderNav = () => {
  return (
    <div className='w-full h-full'>
       <a href="">
        <Image src={'/Header/cart.svg'} alt='' width={40} height={40}/>
       </a>
    </div>
  )
}

export default HeaderNav
