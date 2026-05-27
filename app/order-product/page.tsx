"use client"
import { useRouter } from "next/navigation"
import ForwardBtn from "../_components/ForwardBtn"

const Order = () => {
  const router=useRouter()
  const handleOrder=()=>{
    console.log("order placed success")
    router.push("/")
  }
  return (
    <div>
      <h2> order prudcts</h2>
      <button onClick={handleOrder}> Place order</button>

      <div>
        <ForwardBtn/>
        
      </div>

    </div>
  )
}
export default Order