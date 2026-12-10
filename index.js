import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import productsRouter from './src/routes/products.routes.js';
import authRouter from './src/routes/auth.routes.js';
import uriMalformedHandling from './src/middlewares/uri-malformed-handling.js';

const app = express();
const PORT = 80;

const corsOptions = {
    origin: ['*'],
    methods: ['GET', 'POST', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true
}

app.use(cors(corsOptions));

// Middleware for handling URI malformed requests
app.use(uriMalformedHandling);

app.use(bodyParser.json());

app.use('/api/products', productsRouter);
app.use('/auth', authRouter);

// Middleware for 404 error handling
app.use((req, res) => {
    res.status(404).json({
        error: '404 Path not found',
        message: `Resource at ${req.url} not found.`
    });
});
app.listen(PORT, () => console.log(`Server started on port ${PORT}.`));