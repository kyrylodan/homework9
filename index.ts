

import mongoose from "mongoose";
import express, { Request, Response, NextFunction } from "express";

import { authRouter } from "./src/routes/auth.router";
import { userRouter } from "./src/routes/user.router";
import { ApiError } from "./src/errors/api.error";
import { configs } from "./src/config/configs";
import fileUpload from "express-fileupload";
import swaggerUi from "swagger-ui-express";
import swaggerDocument from "./docs/swagger.json";

const app = express();

// Middleware для парсингу JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(fileUpload());
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
// Логування всіх запитів
app.use((req: Request, res: Response, next: NextFunction) => {
    console.log(`${req.method} - ${req.path}`);
    next();
});

// Роутери
app.use("/auth", authRouter);
app.use("/users", userRouter);

// Глобальний error handler
app.use((error: ApiError, req: Request, res: Response, next: NextFunction) => {
    console.error(error);
    res.status(error.status || 500).json({ message: error.message });
});

// Обробка uncaughtException
process.on("uncaughtException", (err) => {
    console.error("uncaughtException", err);
    process.exit(1);
});

// Старт сервера
const startServer = async () => {
    try {
        console.log("Підключаюсь до MongoDB...");
        await mongoose.connect(configs.MONGO_URI);
        console.log("✅ Підключено до MongoDB");
        console.log("ENV MONGO_URI:", process.env.MONGO_URI);
        console.log("CONFIG MONGO_URI:", configs.MONGO_URI);

        app.listen(configs.APP_PORT, '0.0.0.0', () => {
            console.log(`🚀🚀🚀 Сервер запущено на http://localhost:${configs.APP_PORT} 🚀🚀🚀`);
        });
    } catch (err) {
        console.error("❌ Failed to connect to MongoDB:", err);
        process.exit(1);
    }
};

startServer();


