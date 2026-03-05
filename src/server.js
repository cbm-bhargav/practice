import express from "express";
import sequelize from "./config/database.js";
import router from "./modules/User/userRoutes.js";
import cookieParser from "cookie-parser";
import cors from "cors";

const startServer = async () => {
    const app = express();
    const port = process.env.PORT
    await sequelize.authenticate()
    console.log("Database connection established successfully.");
    await sequelize.sync({ alter: true })
    
    app.use(express.json())
    app.use(cookieParser()) 
    app.use(cors())   
    app.use("/user", router)

    app.listen(port, () => console.log(`Example app listening on port http://localhost:${port}`))
}

startServer()