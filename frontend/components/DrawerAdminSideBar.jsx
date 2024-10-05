"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import React from "react";
import { FaHome } from "react-icons/fa";
import { FaBookOpen, FaPenNib } from "react-icons/fa6";
import { IoClose } from "react-icons/io5";

export default function DrawerAdminSideBar({ closeDrawer }) {
  return (
    <>
      <motion.aside className="flex flex-col border-r w-[50%] bg-white md:hidden h-full fixed z-20"
        initial={{ x: -300, opacity: 0 }} // Initial animation properties
        animate={{ x: 0, opacity: 1 }} // Animation properties when component mounts
        exit={{ x: -300, opacity: 0 }} // Animation properties when component unmounts
        transition={{ duration: 1 }}
      >
        <div className="text-right mt-3 mx-3">
          <IoClose
            size={25}
            className="inline-block font-bold "
            onClick={closeDrawer}
          />
        </div>
        <Link href="/admin/dashboard" onClick={closeDrawer}>
          <div className="flex py-3 px-3 rounded-md my-1 mx-1 hover:bg-slate-100 duration-150 text-slate-700 gap-2">
            <FaHome size={20} />
            Dashboard
          </div>
        </Link>
        <Link href="/admin/books" onClick={closeDrawer}>
          <div className="flex py-3 px-3 rounded-md my-1 mx-1 hover:bg-slate-100 duration-150 text-slate-700 gap-2">
            <FaBookOpen size={20} />
            Books
          </div>
        </Link>
        <Link href="/admin/add-book" onClick={closeDrawer}>
          <div className="flex py-3 px-3 rounded-md my-1 mx-1 hover:bg-slate-100 duration-150 text-slate-700 gap-2">
            <FaPenNib size={20} />
            Add
          </div>
        </Link>
      </motion.aside>
      <motion.div
      initial={{  opacity: 0 }} // Initial animation properties
      animate={{  opacity: 0.8 }} // Animation properties when component mounts
      exit={{ opacity: 0 }} // Animation properties when component unmounts
      transition={{ duration: 1 }}
        className="h-screen w-full bg-black opacity-80 fixed z-10 md:hidden"
        onClick={closeDrawer}
      ></motion.div>
    </>
  );
}
