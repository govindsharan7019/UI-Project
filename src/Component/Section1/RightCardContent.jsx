import React from 'react';
import { ArrowRight } from 'lucide-react';

function RightCardContent(props) {
  return (
    <div className='absolute  h-full top-0 left-0 w-full p-8 flex flex-col justify-between'> 
      <h2 className='flex justify-center text-xl font-bold p-4 text-black h-12 w-12 bg-white rounded-full items-center'>{props.id+1}</h2>
      <div className=' '>
        <p className='text-xl leading-relaxed mb-30 text-white'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum minima iure quam veritatis possimus ea iste dolor! Iure, nobis laboriosam.</p>
        <div className=' flex justify-between'>
          <button className={`${props.color} rounded-full font-medium text-white px-6 py-2`}>{props.tag}</button>
          <button className={`${props.color} rounded-full font-medium text-white px-3 py-2`}> <ArrowRight /> </button>
        </div>
      </div>
    </div>
  )
}

export default RightCardContent;
