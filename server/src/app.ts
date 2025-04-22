import express from "express";
import cors from "cors";
import "dotenv/config";
import { connectToMongo } from "./data/connectToMongo";
import userRouter from "./routers/userRouter";
import taskRouter from "./routers/taskRouter";
import productRouter from "./routers/productRouter";
import personRouter from "./routers/personRouter";
import documentRouter from "./routers/documentRouter";
import shortageRouter from "./routers/shortageRouter";

const app = express();
const PORT = process.env.PORT || 4000;
connectToMongo();

app.use(cors());
app.use(express.json());
app.use("/api/user", userRouter);
app.use("/api/task", taskRouter);
app.use("/api/product", productRouter);
app.use("/api/person", personRouter);
app.use("/api/document", documentRouter);
app.use("/api/shortage", shortageRouter);

app.listen(PORT, () => console.log(`Server is runing on port: ${PORT} 🚀`));
