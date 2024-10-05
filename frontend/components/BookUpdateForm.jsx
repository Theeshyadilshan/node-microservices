"use client";
import React, { useRef, useState } from "react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { motion } from "framer-motion";
import { useToast } from "./ui/use-toast";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function BookUpdateForm({ book }) {
  const router=useRouter()
  const { toast } = useToast();
  const [selectedImage, setSelectedImage] = useState(book.cover);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedPdf, setSelectedPdf] = useState(book.pdf);
  const [bookAddFormData, setBookAddFormData] = useState({
    title: book.title,
    author: book.author,
    pages: book.pages,
    description: book.description,
  });
  const [bookAddFormError, setBookAddFormError] = useState({
    title: "",
    author: "",
    pages: "",
    description: "",
    cover: "",
    pdf: "",
  });

  const coverRef = useRef();
  const pdfRef = useRef();

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => setSelectedPdf(e.target.result);
    reader.readAsDataURL(file);
  };

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => setSelectedImage(e.target.result);
    reader.readAsDataURL(file);
  };
  const handleBookFormData = (event) => {
    const { name, value } = event.target;
    setBookAddFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    // if (!handleValidation()) {
    //   return;
    // }
    setIsLoading(true);
    const formData = {
      ...bookAddFormData,
    };

    if (coverRef.current.value) {
      formData.cover = selectedImage;
    }
    
    if (pdfRef.current.value) {
      formData.pdf = selectedPdf;
    }
    const response = await fetch(`/book-service/update-book/${book._id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });
    if (response.status > 300) {
      const content = await response.json();
      const error = content.errors;
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: error[0].msg,
      });
    } else {
      const content = await response.json();
      toast({
        title: "Success",
        description: content.msg,
      });
      // setBookAddFormData({
      //   title: "",
      //   author: "",
      //   pages: 0,
      //   description: "",
      // });
      // setSelectedImage(null);
      // setSelectedPdf(null);

      // coverRef.current.value = null;
      // pdfRef.current.value = null;
      router.refresh()
    }
    setIsLoading(false);
  };
  const handleValidation = () => {
    let isValid = true;

    // Clear previous errors
    setBookAddFormError({
      title: "",
      author: "",
      pages: "",
      description: "",
      cover: "",
      pdf: "",
    });

    if (bookAddFormData.title === "") {
      setBookAddFormError((prev) => ({
        ...prev,
        title: "Title cannot be empty",
      }));
      isValid = false;
    }
    if (bookAddFormData.author === "") {
      setBookAddFormError((prev) => ({
        ...prev,
        author: "Author cannot be empty",
      }));
      isValid = false;
    }
    if (bookAddFormData.pages <= 0 || isNaN(bookAddFormData.pages)) {
      setBookAddFormError((prev) => ({
        ...prev,
        pages: "Pages must be greater than 0",
      }));
      isValid = false;
    }
    if (
      bookAddFormData.description === "" ||
      bookAddFormData.description.length < 8
    ) {
      setBookAddFormError((prev) => ({
        ...prev,
        description: "Description must be at least 8 characters long",
      }));
      isValid = false;
    }
    if (selectedImage === null) {
      setBookAddFormError((prev) => ({
        ...prev,
        cover: "Cover image must not be empty",
      }));
      isValid = false;
    }
    if (selectedPdf === null) {
      setBookAddFormError((prev) => ({
        ...prev,
        pdf: "Select the book Pdf",
      }));
      isValid = false;
    }

    return isValid;
  };

  return (
    <div className="mb-3">
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="title">Title</label>
          <Input
            id="title"
            type="text"
            className="focus-visible:ring-orange-400 mt-1"
            name="title"
            onChange={handleBookFormData}
            value={bookAddFormData.title}
          />
          {bookAddFormError.title !== "" && (
            <motion.span
              className="text-red-500 mt-1 text-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {bookAddFormError.title}
            </motion.span>
          )}
        </div>
        <div className="mb-3">
          <label htmlFor="author">Author</label>
          <Input
            id="author"
            type="text"
            className="focus-visible:ring-orange-400 mt-1"
            name="author"
            onChange={handleBookFormData}
            value={bookAddFormData.author}
          />
          {bookAddFormError.author !== "" && (
            <motion.span
              className="text-red-500 mt-1 text-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {bookAddFormError.author}
            </motion.span>
          )}
        </div>
        <div className="mb-3">
          <label htmlFor="pages">Pages</label>
          <Input
            id="pages"
            type="number"
            className="focus-visible:ring-orange-400 mt-1"
            name="pages"
            onChange={handleBookFormData}
            value={bookAddFormData.pages}
          />
          {bookAddFormError.pages !== "" && (
            <motion.span
              className="text-red-500 mt-1 text-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {bookAddFormError.pages}
            </motion.span>
          )}
        </div>
        <div className="mb-3">
          <label htmlFor="description">Description</label>
          <Textarea
            id="description"
            type="text"
            className="focus-visible:ring-orange-400 mt-1"
            name="description"
            onChange={handleBookFormData}
            value={bookAddFormData.description}
          />
          {bookAddFormError.description !== "" && (
            <motion.span
              className="text-red-500 mt-1 text-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {bookAddFormError.description}
            </motion.span>
          )}
        </div>
        <div className="mb-3">
          <label>Cover</label>
          {selectedImage && (
            <div>
              <Image
                src={selectedImage}
                alt="Selected"
                layout="responsive"
                width={700} // specify the width of the image
                height={300} // specify the height of the image
                style={{ maxWidth: "100%", height: "auto" }}
              />
            </div>
          )}
          <Input
            type="file"
            id="cover"
            accept="image/*"
            className="focus-visible:ring-orange-400 mt-1"
            ref={coverRef}
            onChange={handleImageChange}
          />
          {bookAddFormError.cover !== "" && (
            <motion.span
              className="text-red-500 mt-1 text-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {bookAddFormError.cover}
            </motion.span>
          )}
        </div>
        <div className="mb-3">
          <label>Pdf</label>
          <Input
            type="file"
            id="pdffile"
            className="focus-visible:ring-orange-400 mt-1"
            accept=".pdf"
            ref={pdfRef}
            onChange={handleFileChange}
          />
          {bookAddFormError.pdf !== "" && (
            <motion.span
              className="text-red-500 mt-1 text-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {bookAddFormError.pdf}
            </motion.span>
          )}
        </div>

        <Button type="submit" disabled={isLoading}>
          {isLoading ? "Loading" : "Update Book"}
        </Button>
      </form>
    </div>
  );
}
