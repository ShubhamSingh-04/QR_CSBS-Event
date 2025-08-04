import express from "express"
import logger from "./utils/logger.util.js"
import morgan from "morgan"

import getRelativePath from "./utils/getFilePath.util.js"

const app = express()

app.use(express.json())

app.use(morgan("dev"))


const fileName = getRelativePath(import.meta.url)


app.get('/health', (req, res) => {
    res.status(200).json({
        "status": 200,
        "message": "Server Accessed: SS-DESKTOP. Server Connected."
    })

    logger.success("/health accessed", fileName)
})

export default app