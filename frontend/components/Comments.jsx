import React from 'react'
import CommentCard from './CommentCard'

export default async function Comments({bookId}) {
    const res=await fetch(`http://nginx/comment-service/get-comments/${bookId}`)
    const comments=await res.json()
    if(!res.ok){
      return <h1 className='mt-3 ml-3'>No Comments!!!</h1>
    }
  return (
    <div>
    {comments.map((comment)=>(
        <CommentCard comment={comment}/>
    ))}
    </div>
  )
}
