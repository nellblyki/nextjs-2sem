'use server'

import { revalidatePath } from "next/cache"
import { prisma } from "./prisma"
import { writeFile } from "node:fs/promises"
import { join } from "node:path"
import { url } from "node:inspector"
import z, { email } from "zod"
import { message } from "antd"


export async function createUser(initionalState,formData) {
    console.log(initionalState)
    // const files = formData.getAll('photo')
    // const imagesUrls = []
    // const allowedType = ['images/jpeg', 'images/png', 'images/webp', 'images/svg+xml']
    // for (const img of files) {

    //     if (img.size > 1000000) {
    //         break
    //     }
    //     if (!allowedType.includes(img.type)) {
    //         console.log('Ошибка типа')
    //         break;
    //     }

    //     const buffer = Buffer.from(await img.arrayBuffer())
    //     const imageName = Date.now() + img.name.replaceAll(' ', '_')
    //     await writeFile(
    //         join('public', 'photos', imageName),
    //         buffer
    //     )
    //     imagesUrls.push({ url: `/photos/${imageName}` })
    // }

    const schema = z.object({
        age: z.number().min(1).max(98),
        email: z.email(),
        password: z.string().min(8).max(16),
        userName: z.string().min(2).max(20)
    })

    const ValidateData = schema.safeParse({
        age: Number(formData.get('age')),
        email: formData.get('email'),
        userName: formData.get('username'),
        password: formData.get('password'),
        //     // photos: {
        //     //     createMany: {
        //     //         data: imagesUrls
        //     //     }
        //     // }
    })

    if (ValidateData.success) {
        const user = await prisma.user.create({
            data: ValidateData.data

        })

        revalidatePath('/users')

        return {
            message: 'Успешно добавлен пользователь'
        }

    }else{
        console.log(ValidateData.error.issues)
        return{
            error: ValidateData.error.issues
        }
    }



}
export async function deleteUser(id) {
    const deletedUser = await prisma.user.delete({
        where: {
            id: id
        }
    })
    revalidatePath('/users')
}
export async function updataUser(user) {
    const updatedUser = await prisma.user.update({
        where: {
            id: user.id
        },
        data: {
            age: user.age,
            email: user.email,
            password: user.password,
            userName: user.userName
        }
    })
    revalidatePath('/users')
}