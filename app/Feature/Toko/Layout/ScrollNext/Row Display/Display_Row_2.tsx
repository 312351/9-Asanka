    import React from 'react'
    import Image from 'next/image'
    import Link from 'next/link'
    import Display_Image_Slide from '@/app/Feature/Toko/Layout/ScrollNext/Display-Image-Slide'

    const Display_Row_2 = () => {
    return (
    <div className=" grid ">
    <div className="grid md:grid-cols-3 space-x-3  w-full h-[35vh]">
    <Link href={""}>
        <div className="relative w-full aspect-[/2] rounded-sm overflow-hidden">
            <Display_Image_Slide
                ImgList={[
                    "/Display/Display (2.).png",
                    "/Display/Display (7).png",
                    "/Display/Display (3).jpg",
                    "/Display/Display (14).png",
                    "/Display/Display (13).png",
                    "/Display/Display (12).png"
                ]}
            />
        </div>
    </Link>

    
    <div className=' aspect-[5/2] relative'>
        <Image src={'/Display/Display (2).jpg'} alt='' fill className='object-cover rounded-md'/>
    </div>          
      

    <Link href={""}>
        <div className="relative w-full rounded-sm overflow-hidden">
            <Display_Image_Slide
                ImgList={[
                     "/Display/Display (11).png",
                     "/Display/Display (10).png",
                     "/Display/Display (9).png",
                     "/Display/Display (8).png",
                     "/Display/Display (6).png",
                     "/Display/Display (1).jpg",
                     "/Display/Display (1.).png",

                ]}
            />
        </div>
    </Link>
</div>
</div>
    )
    }

    export default Display_Row_2
