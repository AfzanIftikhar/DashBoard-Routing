import React from 'react'
import { Outlet } from 'react-router-dom'
import SideBar from './Components/SideBar/SideBar'

function Layout() {
  return (
    <div className='flex '>
        <div className='w-[15%]'>
     <SideBar/>     
     </div>
        <main className=" p-10 ml-3 w-[85%]">
     <Outlet/>
     </main>
    </div>
  )
}

export default Layout
