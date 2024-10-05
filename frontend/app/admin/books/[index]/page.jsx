import AdminBooks from "@/components/AdminBooks";
import AdminPage from "@/components/AdminPage";
import axios from "axios";
import { headers } from "next/headers";
import { notFound } from "next/navigation";

import React from "react";

export default async function page({ params }) {
  const pageIndex = +params.index;
  const headersList=headers()
  
  let data;
  try {
    const res = await axios.get(`http://nginx/book-service/paginated-books/${pageIndex}`,{headers:headersList});
    data = res.data;
  } catch (error) {
    return notFound();
  }
  if (!Number.isInteger(pageIndex) || pageIndex <= 0||pageIndex>data.latestPage) {
    return notFound();
  }
  return (
    <AdminPage>
      <AdminBooks data={data} pageIndex={pageIndex}/>
    </AdminPage>
  );
}
