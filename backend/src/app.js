import express from "express"
import cors from "cors"
import { erroHandler } from "./middleware/errorHandler.js"
import { conn } from "./config/sequelize.js"
import "./shared/database/associations.js"

import usuariRouter from "./features/usuario/usuarioRouter.js"
import pensamentoRoutes from "./features/pensamento/pensamentoRouter.js"

const app = express()
conn.sync()
app.use(express.json())
app.use(cors({
    origin:"*",
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    credentials: true
}))
app.use("/api/v1/usuarios", usuariRouter)
app.use("/api/v1/pensamentos", pensamentoRoutes)
app.use((request, response) => {
    response.status(404).json
    ({
        success: false,
        statusCode:404,
        mensagem:"Rota não encontrada"
    })
})

app.use(erroHandler)

export default app