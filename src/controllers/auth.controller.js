import { generateToken } from '../utils/token-generator.js';

const default_user = {
    id: 1,
    email: 'user@email.com',
    password: 'strongPass123'
}

export async function login(req, res) {
    const { email, password } = req.body || {};
    const user = { id: 1, email };
    if (typeof email !== 'string' || email.length <= 0) {
        res.status(400).json({
            error: '400 Bad request',
            message: 'The email is missing. Both email and password are required.'
        });
    } else if (typeof password !== 'string' || password.length <= 0) {
        res.status(400).json({
            error: '400 Bad request',
            message: 'The password is missing. Both email and password are required.'
        });
    } else if (email === default_user.email && password === default_user.password) {
        const token = generateToken(user);
        res.status(200).json({
            message: 'Login successful.',
            token
        });
    } else {
        res.status(401).json({
            error: '401 Unauthorized',
            message: 'Email or password does not match.'
        });
    }
}