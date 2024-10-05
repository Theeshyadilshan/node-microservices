'use client'
import React from "react";
import { Button } from "./ui/button";
import { FaDownload } from "react-icons/fa6";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function DownloadBtn({link,bookId}) {
    const router=useRouter()
    const incrementDownloads=async()=>{
        try {
            await axios.patch(`/book-service/increment-downloads/${bookId}`)
            router.refresh()
        } catch (error) {
            console.log(error.response.data);
        }
       
    }
  return (
    <a href={link} onClick={incrementDownloads}>
      <Button className="bg-orange-400 flex gap-2">
        <FaDownload /> Download
      </Button>
    </a>
  );
}
