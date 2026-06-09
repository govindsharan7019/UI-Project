import React from 'react'
import LeftContent from './LeftContent';
import RightContent from './RightContent';

function Main(props) {
  return (
    <div id='main' className=' flex items-center pb-20 pt-6 h-[90vh] overflow-hidden  gap-10 px-18 '>
        <LeftContent/>
        <RightContent users={props.users}/>
    </div>
  )
}

export default Main;
