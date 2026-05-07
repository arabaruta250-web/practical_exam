import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import UserRoutes from './routes/UserRoutes.js';
import CarRoutes from './routes/CarRoutes.js';
import ServiceRoutes from './routes/ServiceRoutes.js';
import PaymentRoutes from './routes/PaymentRoutes.js';
import ServiceRecordRoutes from './routes/ServiceRecordRoutes.js';

dotenv.config()
const app = express();

//middlewares
app.use(cors());
app.use(express.json());

//DB connection

mongoose.connect(process.env.MONGODB_URI, )
.then(() => {
    console.log('DB connected!');
})
.catch((err) => {
    console.error("DB connection error:", err);
})

app.use('/api/auth', UserRoutes)
app.use('/api/cars', CarRoutes)
app.use('/api/services', ServiceRoutes)
app.use('/api/payments', PaymentRoutes)
app.use('/api/ServiceRecords', ServiceRecordRoutes)






app.listen(process.env.PORT, () => {
    console.log(`server is running on http://localhost:${process.env.PORT}`);
});