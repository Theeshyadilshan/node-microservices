import React from 'react'
import { Card, CardHeader, CardTitle } from './ui/card'
import Image from 'next/image'

export default function GenresCard({name,image}) {
  return (
    <Card className='overflow-hidden'>
        <Image className='h-[250px] w-full rounded-t-lg hover:scale-110 duration-300 hover:brightness-50' width={400} height={400} src={image}/>
        <CardHeader>
            <CardTitle>
                {name}
            </CardTitle>
        </CardHeader>
    </Card>
  )
}
