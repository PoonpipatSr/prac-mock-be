import * as repo from "../repositories/book-repository.js"
import * as error from "../errors/error.js"

export const getAllBooksByCatgId = async (page, limit, categoryId, keyword) => {
    const skip = (page - 1) * limit

    const books = await repo.findAllBooks()
    
    if (keyword){
        const words = []
        if (!categoryId) {
            books.find((word) => {
                if (word.title.includes(keyword)) {
                    words.push(word)
                }
            })
        }
        else {
            const catBooks = await repo.findAllBooksByCatgId(skip, limit, categoryId)

            catBooks.find((word) => {
                if (word.title.includes(keyword)) {
                    words.push(word)
                }
            })
        }
        const bookId = []
        words.forEach(e => { 
            bookId.push(e.id) 
            
        })
        
        if (bookId.length === 0) {
            throw error.notFoundError(`Cannot found categoryId ${categoryId} with a keyword likes '${keyword}'`)
        }
        
        return {
            data: await repo.findAllBooksByCatgId(skip, limit, bookId),
            pagination: {
                page: page,
                limit: limit
            }
        }
    }

    return {
        data: await repo.findAllBooksByCatgId(skip, limit, categoryId),
        pagination: {
            page: page,
            limit: limit
        }
    }
}