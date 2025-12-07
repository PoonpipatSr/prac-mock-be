import express from "express"
import bookRouter from "./routes/book-route.js"
import rentalRouter from "./routes/rental-route.js"

const app = express()
const port = 9000

app.use(express.json())

app.get("/", (req, res) => {
    res.json("Than Ju 49")
})

app.use("/67130500105/api", bookRouter)
app.use("/67130500105/api", rentalRouter)

app.listen(port, () => {
    console.log(`Backend listening on port ${port}`);
})