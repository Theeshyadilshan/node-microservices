"use client";
import React, { useState } from "react";
import { Button } from "./ui/button";
import { MdOutlineSearch } from "react-icons/md";
import { AnimatePresence, motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { FaBars } from "react-icons/fa";
import { usePathname, useRouter } from "next/navigation";
import DrawerAdminSideBar from "./DrawerAdminSideBar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Image from "next/image";
import { useUser } from "@/context/userContext";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

export default function NavBar() {
  const user = useUser();
  const router = useRouter()
  const [search, setSearch] = useState(false);
  const [searchwords,setSearchWords]=useState('')
  const [openDrawer, setOpenDrawer] = useState(false);
  const toggleSearch = () => {
    setSearch((prev) => (prev = !prev));
  };
  const pathName = usePathname();
  const closeDrawer = () => [setOpenDrawer(false)];

  const submitSearch=(e)=>{
    e.preventDefault()
    router.push(`/book-search?search=${searchwords}`)
  }
  return (
    <div>
      <nav className="px-5 py-2 border-b fixed backdrop-filter backdrop-blur-lg w-full  z-10">
        <div className="flex justify-between">
          <div className="flex items-center">
            {pathName.startsWith("/admin") && (
              <FaBars
                size={25}
                className="text-slate-700 border rounded-md py-1 px-1 mr-2 md:hidden cursor-pointer"
                onClick={() => setOpenDrawer(true)}
              />
            )}
            <Link href="/">
              <h1 className="text-orange-400 font-bold text-2xl">Pusthakale</h1>
            </Link>
          </div>

          <div className="flex gap-3 items-center">
            <MdOutlineSearch
              size={27}
              className=" bg-gray-300 rounded-full px-1 py-1 cursor-pointer"
              onClick={toggleSearch}
            />
            {(user.user.isAuthenticated && user.user.user.isAdmin) && (
              <Link href="/admin/dashboard">Admin</Link>
            )}

            {user.user.isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild className="cursor-pointer">
                  <Avatar>
                    <AvatarImage src={user.user.user.image} />
                    <Image src={user.user.user.image} width={50} height={50} alt='profile'/>
                    <AvatarFallback>
                      {user.user.user.name.split("")[0]}
                    </AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56 mr-3">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuLabel className="font-light">
                    {user.user.user.name}
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuLabel className="font-light">
                    {user.user.user.email}
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuGroup>
                    <DropdownMenuItem className="cursor-pointer">
                      <a href="/user-service/auth/logout">Logout</a>
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator />
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="default" size="sm" className="bg-orange-400">
                    Login
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle>Login</DialogTitle>
                    <DialogDescription>
                      Pusthakale: A Leading Ebooks Platform for Diverse and
                      Engaging Digital Reading Experiences
                    </DialogDescription>
                  </DialogHeader>
                  <div class="flex items-center justify-center">
                    <a
                      href="/user-service/auth/google"
                      class="px-4 py-2 border flex gap-2 border-slate-200  rounded-lg text-slate-700  hover:border-slate-400  hover:text-slate-900  hover:shadow transition duration-150"
                    >
                      <Image
                        width={48}
                        height={48}
                        class="w-6 h-6"
                        src="https://www.svgrepo.com/show/475656/google-color.svg"
                        loading="lazy"
                        alt="google logo"
                      />
                      <span>Login with Google</span>
                    </a>
                  </div>
                </DialogContent>
              </Dialog>
            )}
          </div>
        </div>
<form onSubmit={submitSearch}>
        <AnimatePresence>
          {search && (
            <motion.div
              initial={{ height: 0, opacity: 0 }} // Initial animation properties
              animate={{ height: "auto", opacity: 1 }} // Animation properties when component mounts
              exit={{ height: 0, opacity: 0 }} // Animation properties when component unmounts
              transition={{ duration: 0.3 }}
            >
              <Input
                placeholder="Search"
                className="rounded-full mt-3 focus-visible:ring-orange-400 mb-1"
                onChange={(e)=>setSearchWords(e.target.value)}
                value={searchwords}
              />
            </motion.div>
          )}
        </AnimatePresence>
        </form>
      </nav>
      <AnimatePresence>
        {openDrawer && <DrawerAdminSideBar closeDrawer={closeDrawer} />}
      </AnimatePresence>
    </div>
  );
}
