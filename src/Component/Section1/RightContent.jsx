import React from 'react'
import RightCard from './RightCard';

function RightContent(props) {
  console.log(props.users);
  return (
    <div id='rightcontent' className=' w-3/4 h-full rounded-4xl flex flex-nowrap  mb-12  overflow-x-auto p-6  '>
      {props.users.map(function(elem,idx){
        return <RightCard  key={idx} id={idx} color={elem.color} img={elem.img} tag={elem.tag}/>
      })}
    </div>
  )
}

export default RightContent;
