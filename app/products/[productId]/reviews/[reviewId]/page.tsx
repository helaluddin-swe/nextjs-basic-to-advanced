import { notFound } from "next/navigation"

const ReviewId =async ({params,}:{params:{productId:string,reviewId:string}}) => {
  const {productId,reviewId}=await params
  if(parseInt(productId)>1000){
    notFound()

  }
  return (
    <div> Product reviews of {reviewId} of product {productId}</div>
  )
}
export default ReviewId