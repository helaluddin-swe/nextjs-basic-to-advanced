import Link from "next/link"

const ArticleList = () => {
  return (
    <div>ArticleList

      <div className="">
        <Link href="/articles/news-international-123?lang=en"> Article 01</Link>
        <Link href="/articles/news-international-123?lang=en"> Article 01</Link>
        <Link href="/articles/news-international-123?lang=en"> Article 01</Link>
        <Link href="/articles/news-international-123?lang=en"> Article 01</Link>
      </div>
    </div>
  )
}
export default ArticleList