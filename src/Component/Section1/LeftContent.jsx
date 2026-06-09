import React from 'react'
import Arrow from './Arrow';

function LeftContent() {
  return (
    <div className='w-1/3 h-full relative'>
      <div className='p-4 mt-10'>
          <h3 className='text-7xl mb-7 font-bold leading-[1.1]  '>Prospective <br /> Customer <br /> segmentation</h3>
          <p className='text-xl text-black'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Modi dolor ipsam quibusdam eligendi doloribus dignissimos exercitationem ex asperiores. Reiciendis, beatae.</p>
      </div>
      <div>
          <Arrow className='text-8xl'/>
      </div>
    </div>
  )
}

export default LeftContent;