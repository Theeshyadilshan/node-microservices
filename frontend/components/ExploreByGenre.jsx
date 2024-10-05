import React from 'react'
import BookCard from './BookCard'
import GenresCard from './GenresCard'

export default function ExploreByGenre() {
  return (
    <div>
        <h1 className='text-2xl my-5 font-bold'>Genres</h1>
        <div className=' grid grid-cols-1 gap-3 md:grid-cols-3 sm:grid-cols-2'>
            <GenresCard name={'Fiction'} image={'https://images.unsplash.com/photo-1645199055520-ea95499e3fb9?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'}/>
            <GenresCard name={'Non-Fiction'} image={'https://images.unsplash.com/photo-1658842042844-eeb5ad17b7d3?q=80&w=2458&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'}/>
            <GenresCard name={'Comics'} image={'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'}/>
        </div>
    </div>
  )
}
