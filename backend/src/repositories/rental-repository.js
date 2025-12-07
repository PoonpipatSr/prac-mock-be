import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

export const findRentalByMemberId = async (memberId) => {
    return await prisma.rentals.findMany({
        where: {
            memberId: memberId
        },
        select: {
            id: true,
            members: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                    phone: true
                }
            },
            bookId: true,
            rentalDate: true,
            status: true
        }
    })
}

export const createRentalBooks = async (memberId, bookId) => {
    const now = new Date();
    return await prisma.rentals.create({
        data: {
            memberId: memberId,
            bookId: bookId,
            rentalDate: now
        },
        select: {
            id: true,
            members: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                    phone: true
                }
            },
            bookId: true,
            rentalDate: true,
            status: true
        }
    })
}

export const findBorrowingBook = async (bookId) => {
    return await prisma.rentals.findFirst({
        where: {
            bookId: bookId
        },
        select: {
            status: true
        }
    })
}

export const updateRentalBooks = async (id, name, phone) => {
    return await prisma.members.update({
        where: {
            id: id
        },
        data: {
            name: name,
            phone: phone,
        },
        select: {
            id: true,
            name: true,
            email: true,
            phone: true
        }
    })
}

export const findMemberById = async (id) => {
    return await prisma.members.findUnique({
        where: {
            id: id
        },
        select: {
            id: true,
            name: true,
            email: true,
            phone: true
        }
    })
}

export const deleteRentalBooks = async (memberId, bookId) => {
    return await prisma.rentals.deleteMany({
        where: {
            memberId: memberId,
            bookId: bookId
        }
    })
}