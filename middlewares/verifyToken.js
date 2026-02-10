const jwt = require('jsonwebtoken');
const httpStatusText = require('../utils/httpStatusText');
const AppError = require('../utils/appError');
const verifyToken = (req, res, next) => {

    const authHeader = req.headers['authorization'] || req.headers['Authorization'];
    if (!authHeader) {
        next(new AppError('Access denied. No token provided.', 401, httpStatusText.UNAUTHORIZED));
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
        next(new AppError('Access denied. No token provided.', 401, httpStatusText.UNAUTHORIZED));
    }

    

    try {
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decodedToken;
        next();
    } catch (err) {
        next(new AppError('Invalid token.', 401, httpStatusText.UNAUTHORIZED));
    }

    
};


module.exports = verifyToken;       