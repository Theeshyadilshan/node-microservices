import Link from "next/link";
import React from "react";
import { FaHome, FaPenNib } from "react-icons/fa";
import { FaBookOpen } from "react-icons/fa6";

export default function AdminSideBar() {
  return (
    <aside className="flex flex-col border-r w-[20%] max-md:hidden h-full fixed">
      <Link href="/admin/dashboard">
        <div className="flex py-3 px-3 rounded-md my-1 mx-1 hover:bg-slate-100 duration-150 text-slate-700 gap-2">
          <FaHome size={20} />
          Dashboard
        </div>
      </Link>
      <Link href="/admin/books/1">
        <div className="flex py-3 px-3 rounded-md my-1 mx-1 hover:bg-slate-100 duration-150 text-slate-700 gap-2">
          <FaBookOpen size={20}/>
          Books
        </div>
      </Link>
      <Link href="/admin/add-book">
        <div className="flex py-3 px-3 rounded-md my-1 mx-1 hover:bg-slate-100 duration-150 text-slate-700 gap-2">
          <FaPenNib size={20}/>
          Add
        </div>
      </Link>
    </aside>
  );
}
