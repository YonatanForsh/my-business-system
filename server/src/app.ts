import express from 'express';
import 'dotenv/config';
import userRouter from './routers/userRouter';
import { connectToMongo } from './data/connectToMongo';

const app = express();
const PORT = process.env.PORT || 3000
connectToMongo();
app.use(express.json());
app.use("/api/user", userRouter);

app.listen(PORT, () => console.log(`Server is runing on port: ${PORT} 🚀`));
