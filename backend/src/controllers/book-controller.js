import * as service from "../services/book-service.js"

export const getAllBooksByCatgId = async (req, res) => {
    try {
        const categoryId = req.body?.categoryId
        const keyword = req.body?.keyword

        const page = parseInt(req.query.page) || 1
        const limit = parseInt(req.query.limit) || 5

        const books = await service.getAllBooksByCatgId(page, limit, Number(categoryId), keyword)
        res.status(200).json(books)
    } catch (err) {
        console.error(err);
        if (err.statusCode === 404) {
            res.status(404).json({
                error: "NOT_FOUND",
                message: err.message
            })
        }
        else {
            res.status(500).json({
                error: "INTERNAL_SERVER_ERROR",
                message: err.message
            })
        }
    }
}