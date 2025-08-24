import React from 'react'
import { NavLink, Route, Routes } from 'react-router-dom'
import Fitnes from './Fitnes'
import Shopping from './Shopping'
import Resturant from './Resturant'
import Home from './Home'

function Navbar() {
  return (
   <>
 
    <nav className='navlink'>
        <img className='pic' src="public/Skrinshot 2025-08-19 172015.png" alt="" />
          <NavLink className='navlink' to='/'>Home</NavLink>
        <NavLink className='navlink' to='fitnes'>Fitnes</NavLink>
        <NavLink className='navlink' to='shopping'>Shopping</NavLink>
        <NavLink className='navlink' to='resturant'>Resturant</NavLink>
      



    </nav>
    
   
   


   <Routes>
    <Route path='/' element = {<Home/>}/>
<Route path='fitnes' element = {<Fitnes/>}/>
<Route path='shopping' element = {<Shopping/>}/>
<Route path='resturant' element = {<Resturant/>}/>






   </Routes>
   </>
  )
}

export default Navbar