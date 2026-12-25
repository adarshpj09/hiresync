import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {title:"HireSync | Find jobs and track your applications",description:"Discover opportunities, track applications and find exceptional talent.",icons:{icon:"/favicon.svg"}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
