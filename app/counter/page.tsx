import { Metadata } from "next"
import CounterPage from "./CounterPage"




 export const metadata:Metadata={
  title:{
    absolute:"Counter"
  }
}
const Counter = () => {
  
  return (
    <>
    <CounterPage/>
    </>
  )
}
export default Counter