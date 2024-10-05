import AdminPage from '@/components/AdminPage'
import BookAddForm from '@/components/BookAddForm'
import React from 'react'

export default function page() {
  return (
    <AdminPage>
      <div className='mx-3'>
        <h1 className='text-2xl font-bold mb-3'>Add a Book</h1>
        <BookAddForm/>
      </div>
    </AdminPage>
  )
}