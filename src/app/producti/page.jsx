'use client'
import { useEffect, useState } from "react"
import ProductAdminCard from "../components/ProductAdminCard"

export default function ProductPage() {
    const [products, Setproducts] = useState([])
    useEffect(() => {
        async function getProducts() {
            const resp = await fetch('/api/producti')
            const data = await resp.json()
            Setproducts(data)
            console.log(data)
        }
        getProducts()
    }, [])


    const [title, setTitle] = useState('')
    const [price, setPrice] = useState('')


    async function createProduct(e) {
        e.preventDefault()
        const resp = await fetch('/api/producti', {
            method: 'post',
            body: JSON.stringify(
                {
                    title: title,
                    price: price
                }
            )
        })
        const data = await resp.json()
        if (data.status === 'success') {
            setTitle('')
            setPrice('')
            Setproducts([
                ...products,
                {
                    id: data.message.id,
                    title: data.message.title,
                    price: data.message.price
                }
            ])


        }
        console.log(data)
    }

    
    return (
        <div className="m-5">
            <h1>Producti list</h1>

            <div>
                <h1 className="mt-5">Создать товар</h1>
                <form className="flex gap-5 mt-5" onSubmit={(e) => createProduct(e)}>
                    <input className="border-2 rounded-2xl p-3" value={title} onInput={(e) => setTitle(e.target.value)} type="text" placeholder="Введите название товара" />
                    <input className="border-2 rounded-2xl p-3" value={price} onInput={(e) => setPrice(e.target.value)} type="text" placeholder="Введите цену товара" />
                        <button className="border-2 rounded-2xl  p-3">Создать</button>
                </form>
            </div>

            <div className="flex flex-wrap justify-around mt-10 gap-y-3">
                {
                    products.map(prod => (
                        <ProductAdminCard key={prod.id} prod={prod} Setproducts={Setproducts}/>
                    ))
                }
            </div>
        </div>
    )
}
