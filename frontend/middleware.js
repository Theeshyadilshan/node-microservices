import axios from 'axios'
import { headers } from 'next/headers';
import { NextResponse } from 'next/server'

// This function can be marked `async` if using `await` inside
export async function middleware(request) {
    let user
    const headersList=headers()
    try {
        const res = await axios.get(
          "http://nginx:80/user-service/auth/get-auth-user",
          { headers: headersList }
        );
        user = res.data;
      } catch (error) {
        user = {user:null,isAuthenticated:false};
      }
      console.log(user);
      if(!(user.isAuthenticated&&user.user.isAdmin)){
        return NextResponse.redirect(new URL('/', request.url))
      }
  
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: ['/admin/:path*'],
}
