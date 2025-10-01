import React from 'react'
import Image from 'next/image'

const Display1 = () => {
  return (
     <div className="grid grid-rows-2 gap-y-5">
                        <div className="grid grid-cols-[2fr_1fr_1fr] gap-x-3 aspect-[10/2]">
                            <div className="bg-blue-500 relative rounded-2xl">
                                
                            </div>
                            <div className="bg-blue-600">
                                    b
                            </div>
                            <div className="bg-blue-700">
                                5
                            </div>
                        </div>
                        <div className="grid grid-cols-[1fr_1fr_1fr] gap-x-3 aspect-[10/2]">
                            <div className="bg-blue-500 relative">
                                
                            </div>
                            <div className="bg-blue-600 rounded-2xl">
                                    b
                            </div>
                            <div className="bg-blue-700 rounded-2xl">
                                5
                            </div>
                        </div>
                    </div>
  )
}

export default Display1
