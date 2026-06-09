import React from 'react'
import NavBar from './NavBar';
import Main from './Main';

function Section1(props) {
  return (
    <div className=' justify-between   w-full'>
        <NavBar/>
        <Main users={props.users}/>
    </div>
  )
}

export default Section1;
