import BookCard from "@/components/BookCard";
import BookCarousel from "@/components/BookCarousel";
import ExploreByGenre from "@/components/ExploreByGenre";
import HeroCarousel from "@/components/HeroCarousel";
import axios from "axios";
import { cookies } from "next/headers";

export default async function Home() {
  const cookieStore = cookies();
  const booksRes = await axios.get("http://nginx:80/book-service/get-books");
  const books = booksRes.data;
  let bookRecs = { books: [] };
  let bookError;
  try {
    const res = await axios.get(
      "http://nginx/recommendation-service/get-user-recs",
      { headers: { Cookie: `auth=${cookieStore.get("auth").value}` } }
    );
    bookRecs = { books: res.data };
  } catch (error) {
    bookError = error;
    console.log(error.response);
  }
  console.log(bookRecs.books.length !== 0);
  return (
    <div className="relative">
      <div className="pt-14 pb-10 mx-5">
        <HeroCarousel />
        <h1 className="text-2xl my-5 font-bold">Books</h1>
        {/* <BookCarousel books={books} /> */}
        <div className="gap-5 mx-auto grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 w-[95%]">
          {books.books.map((book) => (
          <BookCard book={book} key={book._id} />
        ))}
        </div>
        
        <ExploreByGenre />

        {!(!!bookError || bookRecs.books.length === 0) && (
          <>
            <h1 className="text-2xl my-5 font-bold">Recommended for you</h1>
            <BookCarousel books={bookRecs} />
          </>
        )}
      </div>
    </div>
  );
}
