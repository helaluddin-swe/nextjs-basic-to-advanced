import Link from "next/link";
import { use } from "react"

const NewsArticles = ({params,searchParams,}:{
  params:Promise<{articleId:string}>;
  searchParams:Promise<{lang?:"en" | "fr" | "bn"}>
}) => {
  const {articleId}=use(params)
  const {lang="en"}=use(searchParams)
  return (
    <div>News article
      <h1>your are viewing {articleId}</h1>
      <p> selected language is {lang}</p>
      <div className="">
        <Link href={`/articles/${articleId}?lang=en`}> English</Link>
        <Link href={`/articles/${articleId}?lang=fr`}> Frech</Link>
        <Link href={`/articles/${articleId}?lang=bn`}> Bangla</Link>
        
      </div>
    </div>
  )
}
export default NewsArticles