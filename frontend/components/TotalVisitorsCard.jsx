import axios from "axios";
import { headers } from "next/headers";
import React from "react";
import { RiUserShared2Line } from "react-icons/ri";

export default async function TotalVisitorsCard() {
  let totalVisitors = 0;
  const headersList=headers()
  try {
    const res = await axios.get("http://nginx/user-service/get-total-visitors",{headers:headersList});
    totalVisitors = res.data.totalVisitors;
    console.log(res.data);
  } catch (error) {
    console.log(error.response.data);
  }
  return (
    <div className="rounded-lg bg-gradient-to-r from-orange-500 from-10% via-orange-400 via-30% to-yellow-500 to-90%">
      <div className="px-3 py-3">
        <h1 className="text-2xl font-bold text-white">Total Visitors</h1>
        <RiUserShared2Line size={30} className="text-white" />
        <h1 className="text-3xl text-white font-bold mt-2">{totalVisitors}</h1>
      </div>
    </div>
  );
}
