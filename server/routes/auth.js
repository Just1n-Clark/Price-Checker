import { Router } from 'express';
import bcrypt from 'bcrypt';
import { pool } from '../db/index.js';
import jsonwebtoken from 'jsonwebtoken';

const router = Router();

router.post('/login', async (req, res) => {
    let username = req.body.username;
    let password = req.body.password;

    try {
        let results = await pool.query('SELECT * FROM Users WHERE username = $1', [username]);
        
        if (results.rows.length == 0)
        {
            return res.status(404).send("User doesn\'t exist!");
        }

        let hashed_password = results.rows[0].hashed_pass;

        // Compare plaintext to hash
        if (await bcrypt.compare(password, hashed_password))
        {
            let _id = results.rows[0].id;
            // Successful login sends jwt
            let token = jsonwebtoken.sign({ id: _id }, process.env.JWT_SECRET, { expiresIn: '1h'});
            res.cookie('token', token, { httpOnly: true });

            res.status(200).send('Logged in!');
        }
        else
        {
            res.status(401).send('Incorrect credentials!');
        }
    } catch (err)
    {
        res.send(err);
    }
});

router.post('/logout', (req, res) => {
    res.clearCookie('token');
    res.send('Logged out!');
});

router.post('/create-account', async (req, res) => {
    let username = req.body.username;
    let password = req.body.password;

    let hashed_password = await bcrypt.hash(password, 10);

    try {
        await pool.query('INSERT INTO Users (username, hashed_pass) VALUES ($1, $2)', [username, hashed_password]);
    } catch (err) {
        res.status(500).send('Server error');
        return;
    }

    res.send('Created account!');
});

export default router;