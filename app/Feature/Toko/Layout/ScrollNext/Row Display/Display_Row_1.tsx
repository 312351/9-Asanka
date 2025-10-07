    import React from 'react'
    import Image from 'next/image'
    import Link from 'next/link'

    const Display_Row_1 = () => {
    return (
        <div className=" grid gap-y-5">
                            <div className="grid grid-cols-[2fr_1.15fr_1.15fr] gap-x-3 aspect-[14/2]">
                            <Link href={""}>
                                <div className="relative w-full h-full rounded-sm overflow-hidden bg-blue-500">
                                    <Image src={"/Display/Display (5).png"} alt='' fill className='bg-cover'/>
                                </div>
                            </Link>
                            <Link href={""}>
                                <div className="relative w-full h-full rounded-sm overflow-hidden bg-blue-500">
                                    <Image src={"/Display/Display (4).png"} alt='' fill className='bg-cover'/>
                                </div>
                            </Link>
                            <Link href={""}>
                                <div className="relative w-full h-full rounded-sm overflow-hidden bg-blue-500">
                                    <Image src={"/Display/Display (3.).png"} alt='' fill className='bg-cover'/>
                                </div>
                            </Link>
                            
                            </div>
</div>
    )
    }

    export default Display_Row_1 
