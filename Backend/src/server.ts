import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import helperRoutes from './Routes/helper.routes';
import path from 'path';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const uri = process.env.MONGO_URI || '';
const folder_path = process.env.FOLDER_PATH || '';

app.use(cors());
app.use(express.json());

app.use("/uploads", express.static(path.join(__dirname, folder_path)));

app.use('/helpers', helperRoutes);
// app.use('/helpers', helperRouter);

mongoose.connect(uri) //TODO maintain all creds in .evn file.
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => console.error('DB Error:', err));
