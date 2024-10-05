"use client"
import React from 'react';
import { usePathname } from 'next/navigation';

export default function Footer() {
    const date = new Date();
    const pathName = usePathname();
    
    return (
        !pathName.startsWith('/admin') && (
            <div className='flex justify-between px-5 py-2 bg-orange-400 items-center'>
                <h1 className='text-white font-bold text-2xl'>Pusthakale</h1>
                <span className='text-white'>© {date.getFullYear()} Pusthakale, Inc.</span>
            </div>
        )
    );
}

