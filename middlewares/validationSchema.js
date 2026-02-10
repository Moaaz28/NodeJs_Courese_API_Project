const { body } = require('express-validator');

const validationSchema = () => {
  return [
    body('name')
        .notEmpty().withMessage('Name is required')
        .isLength({ min: 3 }) .withMessage('Name must be at least 3 characters long'),
    body('price')
        .isFloat({ gt: 0 })
        .withMessage('Price must be a number greater than 0')       
    ];

};

module.exports = validationSchema;