import React from 'react'
export default async function page({ params }) {
  const { id } = await params
  const resp = await fetch(`https://jsonplaceholder.org/posts/${id}`)
  const data = await resp.json()
  return (
    <div>
      <h1>Каталог товаров по ID - {id}</h1>

      <div className="border rounded-xl m-2">
        <h1 className=" font-bold text-2xlq m-2">{data.title}</h1>
        <p className="m-2">{data.content}</p>
      </div>

    </div>
  )
}
