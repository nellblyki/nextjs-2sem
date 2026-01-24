import Link from "next/link"

export default async function page() {
    const resp = await fetch('https://jsonplaceholder.org/posts')
    const data = await resp.json()
  return (
    <div>
      <h1 className="m-4">Каталог товаров</h1>
      {
        data.map(post => (
            <Link  href={`/posts/${post.id}`} className="border rounded-xl m-2 block"
             key={post.id}>
                <h1 className=" font-bold text-2xlq m-2">{post.title}</h1>
                <p className="m-2">{post.content}</p>
            </Link>
        ))
      }
    </div>
  )
}
