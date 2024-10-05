"use client";
import AdminBookCard from "@/components/AdminBookCard";
import { Input } from "@/components/ui/input";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import axios from "axios";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function AdminBooks({ data, pageIndex }) {
  const [search, setSearch] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  useEffect(() => {
    const getSearchedBooks = async () => {
      try {
        const res = await axios.get(
          `/book-service/search-books?search=${search}`
        );
        setSearchResults(res.data.books);
      } catch (error) {
        setSearchResults([]);
      }
    };
    if (search !== "") {
      getSearchedBooks();
    }
  }, [search]);

  return (
    <div className="mx-3 my-3">
      <Input
        placeholder="Search Books"
        className="md:w-[400px] focus-visible:ring-orange-400"
        onChange={(e) => setSearch(e.target.value)}
        value={search}
      />
      {search !== "" ? (
        <>
          <div className="h-full my-3">
            {searchResults.map((book) => (
              <AdminBookCard book={book} key={book._id}/>
            ))}
          </div>
        </>
      ) : (
        <>
          <div className="h-full my-3">
            {data.books.map((book) => (
              <AdminBookCard book={book} key={book._id}/>
            ))}
          </div>
          <div className="mt-auto">
            <Pagination>
              <PaginationContent>
                {pageIndex !== 1 && (
                  <>
                    <PaginationItem>
                      <Link href={`${pageIndex - 1}`} legacyBehavior>
                        <PaginationPrevious />
                      </Link>
                    </PaginationItem>
                    <PaginationItem>
                      <Link href={`${pageIndex - 1}`} legacyBehavior>
                        <PaginationLink>{pageIndex - 1}</PaginationLink>
                      </Link>
                    </PaginationItem>
                  </>
                )}

                <PaginationItem>
                  <Link href={`${pageIndex}`} legacyBehavior>
                    <PaginationLink isActive>{pageIndex}</PaginationLink>
                  </Link>
                </PaginationItem>
                {data.latestPage !== pageIndex && (
                  <>
                    <PaginationItem>
                      <Link href={`${pageIndex + 1}`} legacyBehavior>
                        <PaginationLink>{pageIndex + 1}</PaginationLink>
                      </Link>
                    </PaginationItem>
                    <PaginationItem>
                      <PaginationEllipsis />
                    </PaginationItem>
                    <PaginationItem>
                      <Link href={`${pageIndex + 1}`} legacyBehavior>
                        <PaginationNext />
                      </Link>
                    </PaginationItem>
                  </>
                )}
              </PaginationContent>
            </Pagination>
          </div>
        </>
      )}
    </div>
  );
}
