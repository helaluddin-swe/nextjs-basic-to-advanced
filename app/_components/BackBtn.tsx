"use client"
import { useRouter } from "next/navigation"

const BackBtn = () => {
  const router=useRouter()
  const handleBack=()=>{
    router.back()
  }
  return (
   <button onClick={handleBack} className="px-3 py-2 text-2xl rounded-md bg-cyan-400">Back</button>
  )
}
export default BackBtn