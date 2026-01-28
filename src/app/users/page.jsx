import React from 'react'
import { prisma } from '../lib/prisma'
import UsersTable from './UsersTable'
export default async function page() {

    const data = await prisma.user.findMany({
        // where: {
        //     AND: [
        //         {
        //             email: {
        //                 startsWith: 'qwe'
        //             }
        //         },
        //         {
        //             age: {
        //                 gt: 18
        //             }
        //         }
        //     ]
        // }
        include: {
            photos: true
        }
    })

    return (
        <div>
            <h3 className='m-5'>Users List</h3>
            <div className='m-3'>
                <UsersTable data={data} />
            </div>
        </div>
    )
}
