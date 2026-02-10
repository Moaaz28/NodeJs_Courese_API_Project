const mongose = require('mongoose');
const Schema = mongose.Schema;
const userRole = require('../utils/userRoles');

const validator = require('validator');

const userSchema = new Schema({
    firstName: {
        type: String,
        required: true
    },
    lastName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true, //not validator
        validate: [validator.isEmail, 'Invalid email'] 
        
    },
    password: {
        type: String,
        required: true
    },
    token: {
        type: String
    },
    role: {
        type: String,
        enum: [userRole.ADMIN, userRole.USER, userRole.MANAGER],
        default: userRole.USER
    },
    avatar: {
        type: String,
        default: 'uploads/profile.png'
    }
});

const User = mongose.model('User', userSchema);

module.exports = User;