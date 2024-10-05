"use client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { timeAgo } from "@/utils/utils";
import { MdDelete } from "react-icons/md";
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
import { toast } from "./ui/use-toast";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/userContext";

export default function CommentCard({ comment }) {
  const router = useRouter();
  const user=useUser().user.user
  const deleteComment = async (commentId) => {
    try {
      const response = await axios.delete(
        `/comment-service/delete-comment/${commentId}`
      );

      if (response.status === 200) {
        router.refresh();
        toast({
          title: "Success",
          description: response.data.msg,
        });
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: error.response.data.errors[0].msg,
      });
    }
  };
  return (
    <div className="flex justify-between items-center">
      <div className="flex mt-3 mb-2">
        <Avatar>
          <AvatarImage src={comment.userId.image} alt="@shadcn" />
          <AvatarFallback>{comment.userId.name.split("")[0]}</AvatarFallback>
        </Avatar>
        <div className="ml-3">
          <div className="flex">
            <h2 className="">{comment.userId.name}</h2>
            <h3
              className="mx-2 px-1 bg-slate-300 text-white rounded-full max-md:text-sm"
              suppressHydrationWarning
            >
              {timeAgo(comment.published)}
            </h3>
          </div>
          <p className="text-sm">{comment.comment}</p>
        </div>
      </div>
      {(user?._id === comment.userId._id || user?.isAdmin) && (
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <button>
              <MdDelete size={25} className="text-red-500 cursor-pointer" />
            </button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete your
                Comment and remove your data from our servers.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={() => deleteComment(comment._id)}>
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      )}
    </div>
  );
}
