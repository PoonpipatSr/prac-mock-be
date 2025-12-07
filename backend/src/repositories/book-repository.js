import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

export const findAllBooks = async () => {
    return await prisma.books.findMany({
        select: {
            id: true,
            title: true,
            author: true,
            price: true,
            categories: {
                select: {
                    id: true,
                    name: true
                }
            }
        }
    })
}

export const findAllBooksByCatgId = async (skip, take, categoryId) => {
    return await prisma.books.findMany({
        where: {
            categoryId: categoryId
        },
        skip: skip,
        take: take,
        select: {
            id: true,
            title: true,
            author: true,
            price: true,
            categories: {
                select: {
                    id: true,
                    name: true
                }
            }
        }
    })
}

export const findAllBooksById = async (id) => {
    return await prisma.books.findMany({
        where: {
            id: {
                in: id
            }
        },
        select: {
            id: true,
            title: true,
            author: true,
            price: true,
            categories: {
                select: {
                    id: true,
                    name: true
                }
            }
        }
    })
}