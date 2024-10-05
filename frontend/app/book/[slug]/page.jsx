import CommentCard from "@/components/CommentCard";
import Comments from "@/components/Comments";
import DownloadBtn from "@/components/DownloadBtn";
import { Button } from "@/components/ui/button";
import WriteComment from "@/components/WriteComment";
import { capitalizeWords } from "@/utils/utils";
import axios from "axios";
import { format, parseISO } from "date-fns";
import { headers,cookies } from "next/headers";
import Image from "next/image";
import React from "react";
import { FaDownload } from "react-icons/fa6";

export default async function page({ params }) {
  const cookieStore = cookies()
   
  const slug = params.slug;
  const res = await axios.get(
    `http://nginx/book-service/get-book-by-slug/${slug}`
  );
  console.log(res);
  const book = res.data.book;

  const date = parseISO(book.published);
  const bookPublishedDate = format(date, "P");
  try {
    const res=await axios.post(
      "http://nginx/recommendation-service/insert-fav",
      {
        favs: [book._id],
      },
      { headers: {'Cookie':`auth=${cookieStore.get('auth').value}`} }
    );
    console.log(res.data);
  } catch (error) {
    console.log(error.response);
  }
  
  
  return (
    <div className="pt-14 pb-10 mx-7 min-h-[95vh]">
      <h1 className="text-2xl mt-3 mb-5 font-bold">
        {capitalizeWords(book.title)}
      </h1>
      <div className="flex gap-3 flex-wrap">
        <div className="w-[25%] max-md:w-full">
          <Image
            className="w-[200px] h-[275px] object-cover rounded-lg"
            width={450}
            height={800}
            src={book.cover}
            alt={book.title}
          />
        </div>
        <div className="w-[50%] max-md:w-full text-sm">
          <div>
            <span className="font-bold">Title : </span>
            <span>{capitalizeWords(book.title)}</span>
          </div>
          <div>
            <span className="font-bold">Author : </span>
            <span>{book.author}</span>
          </div>
          <div>
            <span className="font-bold">Pages : </span>
            <span>{book.pages}</span>
          </div>
          <div>
            <span className="font-bold">Published : </span>
            <span>{bookPublishedDate}</span>
          </div>
          <div>
            <span className="font-bold">Downloads : </span>
            <span>{book.downloads}</span>
          </div>
        </div>
      </div>
      <div className="my-5">
        <h2 className="text-xl mb-3 font-medium">Book Description</h2>
        <p>{book.description}</p>
        <div className="text-center my-3">
          <DownloadBtn link={book.pdf} bookId={book._id} />
        </div>
        <div className="border-b py-2">
          <h1 className="text-xl font-medium">Comments</h1>
        </div>
        <div className="mt-3">
          <WriteComment bookId={book._id} />
          <Comments bookId={book._id} />
        </div>
      </div>
    </div>
  );
}
