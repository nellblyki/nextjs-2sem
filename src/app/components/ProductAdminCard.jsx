'use client'
import React, { useState } from 'react'

export default function ProductAdminCard({ prod, Setproducts }) {

    const [title, setTitle] = useState(prod.title)
    const [price, setPrice] = useState(prod.price)
    const [isEditing, setIsEditing] = useState(false)

    async function deleteProduct(id) {
        const resp = await fetch('/api/producti', {
            method: 'delete',
            body: JSON.stringify({
                id: id
            })
        })
        const result = await resp.json()

        if (resp.ok) {
            // Setproducts([
            //     ...products.filter(products => products.id !== result.id)
            // ])
            Setproducts(prev => prev.filter(products => products.id !== result.id))
        }
    }

    async function editProduct() {
        const resp = await fetch('/api/producti', {
            method: 'PUT',
            body: JSON.stringify({
                id: prod.id,
                title: title,
                price: price
            })
        })

        if (resp.ok) {
            setIsEditing(false)
        }
    }
    return (
        <div>
            <div className="flex flex-wrap justify-around mt-10 gap-y-3">
                <div className="border w-70 p-4 rounded-2xl">
                    <p key={prod.id}>ID: {prod.id}</p>
                    {
                        isEditing ? <input type='text' value={title} onInput={(e) => setTitle(e.target.value)} />
                            : <p>Title: {title}</p>
                    }
                    {
                        isEditing ? <input type='text' value={price} onInput={(e) => setPrice(e.target.value)} />
                            : <p>Price: {price}$</p>
                    }



                    <div className='flex gap-3'>
                        <button onClick={() => deleteProduct(product.id)} className='p-3 border rounded-2xl cursor-pointer bg-red-600 text-white '>Удалить</button>
                        {
                            isEditing ? <button onClick={() => editProduct()} className='p-3 border rounded-2xl cursor-pointer bg-green-500 text-white'>Cохранить</button>
                                : <button onClick={() => setIsEditing(true)} className='p-3 border rounded-2xl cursor-pointer bg-amber-500 text-white'>Изменить</button>
                        }
                    </div>

                </div>
            </div>
        </div>
    )
}
