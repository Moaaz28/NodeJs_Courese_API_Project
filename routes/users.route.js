const express = require('express');
const router = express.Router();
const multer = require('multer');
const appError = require('../utils/appError');

const diskStorage = multer.diskStorage({
        destination: (req, file, cb) => {
            console.log('File:', file);
            cb(null, 'uploads/');
        },
        filename: (req, file, cb) => {  
            const ext = file.mimetype.split('/')[1];
            const fileName = `user-${Date.now()}.${ext}`;
            cb(null, fileName);
        }
});

const fileFilter = (req, file, cb) => {
    const imageType = file.mimetype.split('/')[0];
    if (imageType === 'image') {
        cb(null, true);
    } else {
        cb(new appError('Only image files are allowed', 400), false);
    }
};

const upload = multer({ 
    storage: diskStorage,
    fileFilter: fileFilter
}); 
            


const usersController = require('../controllers/users.controller');
const validationSchema = require('../middlewares/validationSchema');
const verifyToken = require('../middlewares/verifyToken');


router.route('/')
        .get(verifyToken, usersController.getAllUsers);
router.route('/register')
        .post(upload.single('avatar'), usersController.register);
router.route('/login')
        .post(validationSchema('login'), usersController.login);

module.exports = router;