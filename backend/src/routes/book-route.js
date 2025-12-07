import express from "express"
import * as controller from "../controllers/book-controller.js"

const router = express.Router()

router.get("/books", controller.getAllBooksByCatgId)

export default router