"use client"
import { useRouter } from "next/navigation"

const ForwardBtn = () => {
  const router=useRouter()
  const handleForward=()=>{
    router.forward()
  }
  return (
   <button onClick={handleForward} className="px-3 py-2 rounded-2xl text-2xl text-white bg-red-400">Forward</button>
  )
}
export default ForwardBtn