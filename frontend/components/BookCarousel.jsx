"use client";
import React, { useRef } from "react";
import BookCard from "./BookCard";
import { MdOutlineNavigateNext, MdOutlineNavigateBefore } from "react-icons/md";

const BookCarousel = ({books}) => {
  const carouselRef = useRef(null);

  const scrollLeft = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({
        left: -400,
        behavior: "smooth",
      });
    }
  };

  const scrollRight = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({
        left: 400,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="relative">
      <div
        ref={carouselRef}
        className="flex overflow-scroll gap-2 no-scrollbar"
      >
        {books.books.map((book)=>(
          <BookCard book={book} key={book._id} carousel/>
        ))}
      </div>
      <button
        onClick={scrollLeft}
        className="absolute top-1/2 left-0 transform -translate-y-1/2 bg-orange-400 rounded-full"
      >
        <MdOutlineNavigateBefore size={25} />
      </button>
      <button
        onClick={scrollRight}
        className="absolute top-1/2 right-0 transform -translate-y-1/2 bg-orange-400 rounded-full"
      >
        <MdOutlineNavigateNext size={25} />
      </button>
    </div>
  );
};

export default BookCarousel;
