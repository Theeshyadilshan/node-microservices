"use client";
import React, { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { AnimatePresence, motion } from "framer-motion";
import { Textarea } from "./ui/textarea";
import axios from "axios";
import { toast } from "./ui/use-toast";
import { useUser } from "@/context/userContext";
import { useRouter } from "next/navigation";

export default function WriteComment({ bookId }) {
  const user=useUser().user
  const router = useRouter();
  const [writeCommentOpen, setWriteCommentOpen] = useState(false);
  const [comment, setComment] = useState("");
  const buttonDisabled = comment.trim() === "";

  const addComment = async (e) => {
    e.preventDefault()
    const res = await fetch("/comment-service/add-comment", {
      method: "POST", 
      headers: {
        "Content-Type": "application/json", 
      },
      body: JSON.stringify({ 
        bookId, 
        comment,
      }),
    });
    const content = await res.json();
    if (!res.ok) {
      const error = content.errors;
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: error[0].msg,
      });
    } else {
      router.refresh()
      toast({
        title: "Success",
        description: content.msg,
      });
    }
  };
  if(!user.isAuthenticated){
    return
  }
  return (
    <div>
      <Button variant="outline" onClick={() => setWriteCommentOpen(true)}>
        Write a Comment
      </Button>
      
        <form onSubmit={addComment}><AnimatePresence>
        {writeCommentOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }} // Initial animation properties
            animate={{ height: "auto", opacity: 100 }} // Animation properties when component mounts
            exit={{ height: 0, opacity: 0 }} // Animation properties when component unmounts
            transition={{ duration: 0.3 }}
          >
            <AnimatePresence>
              <Textarea
                className="my-3 focus-visible:ring-orange-400"
                onChange={(e) => setComment(e.target.value)}
                value={comment}
              />
            </AnimatePresence>
            <div className="flex gap-2">
              <Button
              type='button'
                className="bg-red-500"
                onClick={() => setWriteCommentOpen(false)}
              >
                Cancel
              </Button>
              <Button type='submit' disabled={buttonDisabled}>Write</Button>
            </div>
          </motion.div>
        )}</AnimatePresence></form>
      
    </div>
  );
}
