import React from 'react'
import Image from 'next/image'
const Item = () => {
  return (
    <div>
        <div
         className=' aspect-[3/2] bg-blue-700'>
            <div className='aspect-[2.3/2] bg-black rounded-md relative'>
            <Image src="/123975-flash-po-ichiban-kuji-figure-rei-ayanami-evangelion-eva-01-bousou-c-prize-21cm.jpg.webp" alt='' fill />
            </div>
            <div className='w-full h-full'>
                <div className=' h-[15px] px-3'>
                    <div className=' h-auto font-nunito'>
                        <p className='whitespace-nowrap bg-amber-400 max-w-auto'>Pre-Order</p>
                        <p className='font-semibold'>[Name Item]</p>
                        <p className='text-[8px]'>Realese <span>[Month year]</span></p>
                        <p className='font-semibold bg-[] text-[10px]'>IDR 840.000</p>
                        <p className='font-semibold bg-[] text-[10px]'>DP IDR 200.000</p>
                    </div>
                </div>
            </div>
       </div>
    </div>
  )
}

export default Item
