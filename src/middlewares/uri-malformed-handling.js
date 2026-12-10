export default function uriMalformedHandling(req, res, next) {
    try {
        decodeURIComponent(req.path);
        next();
    }
    catch(error) {
        console.log(error);
        res.status(400).json({
            error: '400 Bad request',
            message: error.toString()
        });
    }
}