import express from "express"
import * as controller from "../controllers/rental-controller.js"

const router = express.Router()

router.get("/members/:id/rentals", controller.getRentalByMemberId)
router.post("/rentals", controller.createRentalBooks)
router.put("/members/:id", controller.updateRentalBooks)
router.delete("/rentals", controller.deleteRentalBooks)

export default router