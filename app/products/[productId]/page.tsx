import { Metadata } from "next"
import { notFound } from "next/navigation"
type props={params:Promise<{productId:string}>}


export async function generateMetadata({ params }: props): Promise<Metadata> {
  const id=(await params).productId 
  const title= await new Promise((resolve)=>{
    setTimeout(()=>{
      resolve(`Iphone ${id}`)
    },100)
  })
   return {title:` Product ${title} `
}
}
const ProductDetails =async ({params,}:props) => {
  const {productId}=await params
  if(parseInt(productId)>1000){
    notFound()

  }
  return (
    <div>ProductDetails   {productId}</div>
  )
}
export default ProductDetails