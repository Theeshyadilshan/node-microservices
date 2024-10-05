import BookCard from "@/components/BookCard";
import React from "react";

export default async function page({ searchParams }) {
  const searchWord = searchParams.search;
  const res = await fetch(
    `http://nginx/book-service/search-books?search=${searchWord}`
  );
  const books = await res.json();
  return (
    <div className="min-h-screen">
      <div className="pt-14 pb-10 mx-5 flex flex-wrap gap-5">
        {books.books.map((book) => (
          <BookCard book={book} key={book._id} />
        ))}
      </div>
    </div>
  );
}
