"use client"
import { usePathname } from "next/navigation"

const NotFound = () => {
  const pathName=usePathname()
  const productId=pathName.split("/")[2]
  const reviewId=pathName.split("/")[4]
 
  return (
    <div><h1>Not found {reviewId} and proudct of {productId}</h1> 
    <button >back to home page</button></div>
  )
}
export default NotFound