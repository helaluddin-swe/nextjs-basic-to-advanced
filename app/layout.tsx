"use client"
import { Metadata } from "next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import "./styles.css"

 const metadata:Metadata={
  title:{
    default:"Nextjs learning -helal uddin",
    template:"%s | helal Uddin" },
  description:"ngext"
}
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname=usePathname()
 
  return (
    <html lang="en">

      <body>
       <header>
        {[
          {label:"Register",href:"/register"},
          {label:"Login",href:"/login"},
          {label:"Products",href:"/products"},
        ].map((link)=>{
          const isActive=pathname===link.href || (pathname.startsWith(link.href) && link.href!=="/")
           return (
          
           <Link className={`${isActive? "mr-4 font-bold ":"text-blue-700 mr-4"}`} key={link.label} href={link.href}>
            {link.label}
          </Link>)
})}
       </header>
       
        {children}
        
        </body>
    </html>
  )
}