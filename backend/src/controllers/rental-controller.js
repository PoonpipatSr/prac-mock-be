import * as service from "../services/rental-service.js"

export const getRentalByMemberId = async (req, res) => {
    try {
        const { id } = req.params
        const rentals = await service.getRentalByMemberId(Number(id))
        res.status(200).json(rentals)
    } catch (err) {
        console.error(err);
        res.status(500).json({
            error: "INTERNAL_SERVER_ERROR",
            message: err.message
        })
    }
}

export const createRentalBooks = async (req, res) => {
    try {
        const memberId = req.body?.memberId
        const bookId = req.body?.bookId
        const rentals = await service.createRentalBooks(Number(memberId), Number(bookId))
        res.status(201).json(rentals)
    } catch (err) {
        console.error(err);
        if (err.statusCode === 400) {
            res.status(400).json({
            error: "UNAVAILABLE_BOOKING",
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

export const updateRentalBooks = async (req, res) => {
    try {
        const { id } = req.params
        const name = req.body?.name
        const phone = req.body?.phone
        
        const rentals = await service.updateRentalBooks(Number(id), name, phone)
        res.status(200).json(rentals)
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

export const deleteRentalBooks = async (req, res) => {
    try {
        const memberId = req.body?.memberId
        const bookId = req.body?.bookId
        await service.deleteRentalBooks(Number(memberId), Number(bookId))
        res.status(204).send()
    } catch (err) {
        console.error(err);
        res.status(500).json({
            error: "INTERNAL_SERVER_ERROR",
            message: err.message
        })
    }
}