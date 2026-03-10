import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';

import authRoutes from './routes/auth.js';
import { pool } from './db/index.js';

const app = express()
const port = process.env.EXP_PORT

app.use(cors());
app.use(express.json());
app.use(cookieParser());

app.use('/auth', authRoutes);

pool.query('SELECT NOW()', (err, res) => {
    console.log(err ? err : res.rows[0])
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
