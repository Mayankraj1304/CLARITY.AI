import express from "express"
import helmet from "helmet"
import morgan from "morgan"
import cors from "cors"
import { connectDatabase } from "./config/database.js"

const app = express()

// connect to database
connectDatabase().catch((err) => console.error(err))

app.use(helmet())
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(morgan("dev"))

app.get("/", (req, res) => {
  res.json({ status: "ok", message: "Clarity.AI server running" })
})

// Basic 404
app.use((req, res) => {
  res.status(404).json({ error: "Not Found" })
})

// Error handler
app.use((err, req, res, next) => {
  console.error(err)
  res.status(err.status || 500).json({ error: err.message || "Internal Server Error" })
})

export default app;
