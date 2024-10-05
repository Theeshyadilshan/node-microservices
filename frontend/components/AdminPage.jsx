import React, { Children } from 'react'
import AdminSideBar from './AdminSideBar'

export default function AdminPage({children}) {
  return (
    <div className=''>
      <div className='pt-14 '>
        <AdminSideBar/>
        <div className='md:w-[80%] ml-auto'>
          {children}
        </div>
      </div>
    </div>
  )
}
