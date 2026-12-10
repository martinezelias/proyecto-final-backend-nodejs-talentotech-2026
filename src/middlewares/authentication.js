import jwt from 'jsonwebtoken';
import 'dotenv/config';

const secret_key = process.env.JWT_SECRET_KEY;

// Middleware para verificar el token JWT
export const authentication = (req, res, next) => {
    const token = req.headers['authorization']?.split(' ')[1];

    if (!token) {
        return res.status(401).json({
            error: '401 Unauthorized',
            message: 'The authorization header is required.'
        });
    }

    jwt.verify(token, secret_key, (error) => {
        if (error) {
            return res.status(403).json({
                error: '403 Forbidden',
                message: 'The authorization token is invalid.'
            });
        }
        next();
    });
}