import BackBtn from "./_components/BackBtn"
import ForwardBtn from "./_components/ForwardBtn"


const Home = () => {
  return (
    <div className="text-4xl text-rose-500">
      Welcome Home guyes
   <div className="flex gap-3 ">
    <BackBtn/>
    <ForwardBtn/>


   </div>
      
    </div>
  )
}

export default Home
