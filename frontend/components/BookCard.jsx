import React from 'react'
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
  } from "@/components/ui/card"
import Image from 'next/image'
import Link from 'next/link'
import { format, parseISO } from 'date-fns';
import { capitalizeWords } from '@/utils/utils';
  

export default function 
({book,carousel}) {
  const date = parseISO(book.published);

  const bookPublishedDate = format(date, 'P');
  return (
    <div className={carousel?"":"w-fullß"}>
      <Link href={`/book/${book.slug}`}>
       <Card className={carousel?"h-[300px] w-[250px]":"h-[300px] w-full"}>
       <Image className='w-full h-[50%] rounded-t-lg object-cover' alt={book.title} src={book.cover} width={400} height={400}/>
      
        <CardHeader>
            
            <CardTitle className="line-clamp-2">
                {capitalizeWords(book.title)}
            </CardTitle>
            <CardDescription className="line-clamp-3">
                {book.description}
            </CardDescription>
        </CardHeader>
        
        <CardFooter>
        {/* <span className="text-slate-700 ">
            {bookPublishedDate}
            </span> */}
        </CardFooter>
    </Card></Link> 
    </div>
    
  )
}
