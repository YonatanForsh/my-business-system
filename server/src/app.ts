import express from 'express';
import 'dotenv/config';
import { connectToMongo } from './data/connectToMongo';
import userRouter from './routers/userRouter';
import taskRouter from './routers/taskRouter';
import productRouter from './routers/productRouter';
import providerRouter from './routers/providerRouter';
import customerRouter from './routers/customerRouter';

const app = express();
const PORT = process.env.PORT || 3000
connectToMongo();

app.use(express.json());
app.use("/api/user", userRouter);
app.use("/api/task", taskRouter);
app.use("/api/product", productRouter);
app.use("/api/provider", providerRouter);
app.use("/api/customer", customerRouter);

app.listen(PORT, () => console.log(`Server is runing on port: ${PORT} 🚀`));
