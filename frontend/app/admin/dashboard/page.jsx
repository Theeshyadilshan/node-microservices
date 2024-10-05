import AdminPage from '@/components/AdminPage'
import React from 'react'

import AdminChart from '@/components/AdminChart';
import TotalUsersCard from '@/components/TotalUsersCard';
import TotalBooksCard from '@/components/TotalBooksCard';
import TotalVisitorsCard from '@/components/TotalVisitorsCard';
import axios from 'axios';
import { headers } from 'next/headers';

export default async function page() {
  let chartVisitors = { labels: [], data: [] }
  const headersList=headers()
  try {
    const res = await axios.get("http://nginx/user-service/get-chart-visitors",{headers:headersList});
    chartVisitors = res.data;
    console.log(res.data);
  } catch (error) {
    console.log(error.response.data);
  }
  return (
    <AdminPage>
      <div className='mx-3'>
        <div className='grid md:grid-cols-3 grid-cols-2 gap-2'>
          <TotalUsersCard/>
          <TotalBooksCard/>
          <TotalVisitorsCard/>
        </div>
        <div className='lg:mx-24 mt-5'>
          <AdminChart chartVisitors={chartVisitors}/>
        </div>
        
      </div>
    </AdminPage>
  )
}
