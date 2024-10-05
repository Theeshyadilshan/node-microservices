import React from "react";
import { Avatar} from "./ui/avatar";
import { CiEdit } from "react-icons/ci";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { MdDelete } from "react-icons/md";
import Image from "next/image";
import { format, parseISO } from "date-fns";
import { capitalizeWords } from "@/utils/utils";
import Link from "next/link";
import BookUpdateForm from "./BookUpdateForm";
import { useRouter } from "next/navigation";
import { toast } from "./ui/use-toast";

export default function AdminBookCard({ book }) {
  const router=useRouter()
  const date = parseISO(book.published);

  const bookPublishedDate = format(date, "P");
  async function deleteBook(bookId) {
    const response = await fetch(`/book-service/delete-book/${bookId}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
    });
  
    if (response.status > 300) {
      const content = await response.json();
      const error = content.errors;
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: error[0]?.msg || "An unknown error occurred.",
      });
    } else {
      const content = await response.json();
      toast({
        title: "Success",
        description: content.msg,
      });
      router.refresh()
    }
  }
  
  return (
    <div className="flex justify-between w-full">
      <Link href={`/book/${book.slug}`} className="w-full">
        <div className="py-1 border-b justify-between flex items-center w-full">
          <div className="flex items-center">
            <Avatar>
              <Image
                width={40}
                height={40}
                className="w-[40px] rounded-full"
                src={book.cover}
                alt="@shadcn"
              />
            </Avatar>
            <h1 className="ml-3">{capitalizeWords(book.title)}</h1>
          </div>
          <div className="flex items-center mr-3">
            <span className="bg-slate-400 rounded-lg text-white text-sm px-1 max-sm:hidden">
              {`Published ${bookPublishedDate}`}
            </span>
          </div>
        </div>
      </Link>
      <Dialog>
        <DialogTrigger asChild>
          <button>
            <CiEdit size={25} />
          </button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px] max-h-[95vh] overflow-scroll">
          <DialogTitle>
            <h1>Update Book</h1>
          </DialogTitle>
          <BookUpdateForm book={book}/>
        </DialogContent>
      </Dialog>

      <AlertDialog>
        <AlertDialogTrigger>
          <MdDelete className="text-red-500 mx-2 cursor-pointer" size={25} />
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete this
              book and remove book's data from servers.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction className="bg-red-500" onClick={()=>deleteBook(book._id)}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
