import React from 'react'
import Item from './Item'
import Link from 'next/link'
import { BiRightArrow, BiRightArrowAlt } from 'react-icons/bi'

const ItemAdd = () => {
  const items = Array.from({ length: 6 }) // bikin 10 item
  return (
    <div className='w-full shadow-2xl border-[1.5px]'>
        <div className='w-full h-[35px] px-5 flex flex-col justify-end'>
          <div className='w-full px-5 flex flex-row items-end border-b-2 pb-2'>
            <li className='w-full flex flex-row space-x-5 '>
                <ul>
                    <Link href={"a"}>All Items</Link>
                </ul>
                <ul>
                    <Link href={"a"}>Ready Stock</Link>
                </ul>
                <ul>
                    <Link href={"a"}>Pre Order</Link>
                </ul>
                <ul>
                    <Link href={"a"}>Back Order</Link>
                </ul>
                <ul>
                    <Link href={"a"}>ShowCase</Link>
                </ul>
            </li>
            <li className='text-[#FC4C02]'>
              <ul>
                <Link href={'/Feature/Toko/Layout/ScrollNext/Item_Priview_Admin'} className='whitespace-nowrap flex flex-row items-center'>Edit Item span<BiRightArrowAlt/></Link>
              </ul>
            </li>
            </div>
        </div>
    <div className="w-full  grid gap-4 grid-cols-[repeat(auto-fit,minmax(150px,1fr))] p-4 tw-font-nunito">
      {items.map((_, index) => (
        <Item key={index} />
      ))}
    </div>
    </div>
  )
}

export default ItemAdd
