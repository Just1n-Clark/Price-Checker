import jsonwebtoken from 'jsonwebtoken';

export default function authMiddleWare(req, res, next)
{
    let token = req.cookies.token;

    if (token == null)
    {
        res.status(404).send('Token not found');
        return;
    }

    try {
        req.user = jsonwebtoken.verify(token, process.env.JWT_SECRET);
    } catch (err)
    {
        res.status(401).send('Incorrect token!');
        return;
    }

    next();
}