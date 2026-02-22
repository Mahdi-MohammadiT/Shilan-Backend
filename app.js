import express from 'express'
import {fileURLToPath} from 'url'
import path from 'path'
import cors from 'cors'
import morgan from 'morgan'
import {catchError, HandleERROR} from 'vanta-api'
import exportValidation from './Middlewares/ExportValidation.js'
import uploadRouter from './Routes/Upload.js'
import IsAdmin from './Middlewares/IsAdmin.js'
import rateLimit from 'express-rate-limit'

const __filename = fileURLToPath(import.meta.url)
export const __dirname = path.dirname(__filename)
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: "Too many requests from this IP, please try again later."
})
const app = express()
app.use(cors())
app.use(limiter)
app.use(express.json())
app.use(morgan('dev'))
app.use(express.static(`${__dirname}/Public`))
app.use(exportValidation)

app.use('/api/upload', IsAdmin, uploadRouter)
app.use((req, res, next) => {
    next(new HandleERROR('Not Found', 404))
})

app.use(catchError)

export default app

