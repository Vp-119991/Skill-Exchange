import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

import userRoutes from './routes/users.js';
import authRoutes from './routes/auth.js';

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb+srv://12302040701191_db_user:CsdeRRTN6d2UtF5n@awd-project.iulcl6n.mongodb.net/AWD-PROJECT")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.use('/users', userRoutes);
app.use('/auth', authRoutes);

app.get("/", (req, res) => {
    res.send("API Running...");
});

app.listen(3000, () => console.log("Server running"));