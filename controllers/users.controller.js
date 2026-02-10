const User = require('../models/user.model');
const httpStatusText = require('../utils/httpStatusText');
const asyncWrapper = require('../middlewares/asyncWrapper');
const AppError = require('../utils/appError');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const generateJWT = require('../utils/generateJWT');




const getAllUsers = asyncWrapper(async (req, res) => {
    const query = req.query;
    const limit = query.limit || 2;
    const page = query.page || 1;
    const skip = (page - 1) * limit;

    const allUsers = await User.find({},{"__v": 0,"password": 0}).limit(limit).skip(skip);
    res.json({
        status: httpStatusText.SUCSSESS,
        data: allUsers
    });  
    
});



const register = asyncWrapper(async (req, res, next) => {
    const { firstName, lastName, email, password, role } = req.body || {};
    console.log('Request file:', req.file);

    if (!firstName || !email || !password) {
        return next(new AppError(
            'firstName, email and password are required',
            400,
            httpStatusText.BAD_REQUEST
        ));
    }

    const oldUser = await User.findOne({ email });

    if (oldUser) {
        return next(new AppError('User already exists', httpStatusText.BAD_REQUEST, 400));
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
        firstName,
        lastName,
        email,
        password: hashedPassword,
        role,
        avatar: req.file.filename
    });

    
   
    const token = generateJWT({ id: newUser._id, email: newUser.email, role: newUser.role });
    newUser.token = token;

    await newUser.save();

    

    res.status(201).json({
        status: httpStatusText.SUCSSESS,
        data: newUser
    });
    

});

const login = asyncWrapper(async (req, res, next) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return next(new AppError('Email and password are required', httpStatusText.BAD_REQUEST, 400));
    }


    const user = await User.findOne({ email });

    if (!user) {
        return next(new AppError('Invalid email or password', httpStatusText.BAD_REQUEST, 400));
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
        return next(new AppError('Invalid email or password', httpStatusText.BAD_REQUEST, 400));
    }

    const token = generateJWT({ id: user._id, email: user.email, role: user.role });

    res.json({
        status: httpStatusText.SUCSSESS,
        data: { message: 'Login successful',"token": token }
    });
});

module.exports = {
    getAllUsers,
    register,
    login
};