import axios from "axios";
import { headers } from "next/headers";
import React from "react";
import { HiOutlineUsers } from "react-icons/hi";

export default async function TotalUsersCard() {
  let totalUsers = 0;
  const headersList=headers()
  try {
    const res = await axios.get("http://nginx/user-service/auth/total-users",{headers:headersList});
    totalUsers = res.data.totalUsers;
    console.log(res.data);
  } catch (error) {
    console.log(error.response.data);
  }
  return (
    <div className="rounded-lg bg-gradient-to-r from-orange-500 from-10% via-orange-400 via-30% to-yellow-500 to-90%">
      <div className="px-3 py-3">
        <h1 className="text-2xl font-bold text-white">Total Users</h1>
        <HiOutlineUsers size={30} className="text-white" />
        <h1 className="text-3xl text-white font-bold mt-2">{totalUsers}</h1>
      </div>
    </div>
  );
}
