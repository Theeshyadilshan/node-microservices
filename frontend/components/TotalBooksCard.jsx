import axios from "axios";
import { headers } from "next/headers";
import React from "react";
import { PiBooksDuotone } from "react-icons/pi";

export default async function TotalBooksCard() {
let totalBooks=0
const headersList=headers()
   try {
    const res=await axios.get('http://nginx/book-service/total-books',{headers:headersList})
    totalBooks=res.data.totalBooks
    console.log(res.data);
   } catch (error) {
    console.log(error.response.data);
   }

  return (
    <div className="rounded-lg bg-gradient-to-r from-orange-500 from-10% via-orange-400 via-30% to-black to-90%">
      <div className="px-3 py-3">
        <h1 className="text-2xl font-bold text-white">Total Books</h1>
        <PiBooksDuotone size={30} className="text-white" />
        <h1 className="text-3xl text-white font-bold mt-2">{totalBooks}</h1>
      </div>
    </div>
  );
}
