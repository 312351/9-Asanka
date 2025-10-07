import React from 'react'
import Display_Row_1 from './ScrollNext/Row Display/Display_Row_1'
import Display_Row_2 from './ScrollNext/Row Display/Display_Row_2'

const Display1 = () => {
  return (
    <div className='min-h-[25vh] py-5 space-y-5 gap-y-5'>
      <Display_Row_1/>
      <Display_Row_2/>
    </div>
  )
}

export default Display1
