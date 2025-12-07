import * as repo from "../repositories/rental-repository.js"
import * as error from "../errors/error.js"

export const getRentalByMemberId = async (memberId) => {
    const rental = await repo.findRentalByMemberId(memberId)

    return rental
}

export const createRentalBooks = async (memberId, bookId) => {
    const status = await repo.findBorrowingBook(bookId)
    if (!status) {
        throw error.notFoundError(`Not found book with id ${bookId}`)
    }
    if (status.status === "borrowed") {
        throw error.badRequest(`Apologize, This book is borrowing by someone.`)
    }

    const rental = await repo.createRentalBooks(memberId, bookId)

    return rental
}

export const updateRentalBooks = async (id, name, phone) => {
    const members = await repo.findMemberById(id)
    if (!members) {
        throw error.notFoundError(`Not found member with id ${id}`)
    }

    const rental = await repo.updateRentalBooks(id, name, phone)

    return rental
}

export const deleteRentalBooks = async (memberId, bookId) => {
    const status = await repo.findBorrowingBook(bookId)
    if (!status) {
        throw error.notFoundError(`Not found book with id ${bookId}`)
    }
    if (status.status === "returned") {
        throw error.badRequest(`This book already returned`)
    }
    const rental = await repo.deleteRentalBooks(memberId, bookId)

    return rental
}