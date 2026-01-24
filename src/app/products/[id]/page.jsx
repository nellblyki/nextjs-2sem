import React from 'react'

export default async function page({params}) {
    const { id } = await params
    const resp = await fetch(`https://dummyjson.com/products/${id}`)
    const data = await resp.json()
    return (
        <div>
            <h1 className='m-4'>Страница продуктов по ID - {id}</h1>
            <div key={data.id} href={`/products/${data.id}`} className='border rounded-xl border-fuchsia-600 m-2'>
                <h1 className='m-2'>Title: {data.title}</h1>
                <p className='m-2'>Description: {data.description}</p>
                <p className='m-2'>Category: {data.category}</p>
                <p className='m-2'>Price: {data.price}$</p>
            </div>
        </div>
    )
}
