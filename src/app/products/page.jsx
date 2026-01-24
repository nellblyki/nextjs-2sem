import Link from 'next/link'
import React from 'react'

export default async function page() {
    const resp = await fetch('https://dummyjson.com/products')
    const data = await resp.json()
    console.log(data.products)

    return (
        <div>
            <h1 className='m-5 ml-12'>Карточки продуктов</h1>
            <div className='flex flex-wrap justify-center '>
                {
                    data.products.map(prod => (
                        <Link key={prod.id} href={`/products/${prod.id}`} className='border-3 rounded-xl border-fuchsia-600 m-2 block w-[340px]'>
                            <h1 className='m-2'>Title: {prod.title}</h1>
                            <p className='m-2'>Description: {prod.description}</p>
                            <p className='m-2'>Category: {prod.category}</p>
                            <p className='m-2'>Price: {prod.price}$</p>
                        </Link>
                    ))
                }
            </div>

        </div>
    )
}
