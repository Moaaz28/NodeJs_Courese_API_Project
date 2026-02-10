const AppError = require('../utils/appError');
const httpStatusText = require('../utils/httpStatusText');



module.exports = (...allowedRoles) => {
    return (req, res, next) => {
        if (!allowedRoles.includes(req.user.role)) {
            return next(new AppError('You do not have permission to perform this action', 401, httpStatusText.FAIL));
        }
        next();
    }
};      