import React from 'react'
import RightCardContent from './RightCardContent';


function RightCard(props) {
  return (
    <div id='rightcard' className='flex justify-between shrink-0  h-full w-110 rounded-4xl overflow-x-hidden relative p-5'>
      <img className='h-full rounded-4xl object-cover' src={props.img} alt="img" />
      <RightCardContent color={props.color} id={props.id} tag={props.tag}/>
    </div>
  )
}

export default RightCard;
