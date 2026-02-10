
const { validationResult } = require('express-validator');
const Course = require('../models/courses.model');
const httpStatusText = require('../utils/httpStatusText');
const asyncWrapper = require('../middlewares/asyncWrapper');
const AppError = require('../utils/appError');

const getAllCourses = asyncWrapper(async (req, res) => {
    const query = req.query;
    const limit = query.limit || 2;
    const page = query.page || 1;
    const skip = (page - 1) * limit;

    const allCourses = await Course.find({},{"__v": 0}).limit(limit).skip(skip);
    res.json({
        status: httpStatusText.SUCSSESS,
        data: allCourses
    });  
    
});


const getCourseById = asyncWrapper(async (req, res, next) => {
  const course = await Course.findById(req.params.id);

  if (!course) {
    return next(new AppError('Course not found', 404, httpStatusText.FAIL));
  }

  res.json({
    status: httpStatusText.SUCSSESS,
    data: course
  });
});


const createCourse = asyncWrapper(async (req, res, next) => {
  
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return next(new AppError('Validation failed', 400, httpStatusText.FAIL, errors.array()));
    }

    const newCourse = new Course({
      name: req.body.name,
      price: req.body.price
    });

    await newCourse.save();

    res.status(201).json({
      status: httpStatusText.SUCSSESS,
      data: newCourse
    });

});


const updateCourse = asyncWrapper(async (req, res, next) => {
  
    
        const course = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true });

        if (!course) {
            return next(new AppError('Course not found', 404, httpStatusText.FAIL));
        }
            
        res.json({ status: httpStatusText.SUCSSESS, data: course });
    
   
});

const deleteCourse = asyncWrapper(async (req, res, next) => {

    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) { 
        return next(new AppError('Course not found', 404, httpStatusText.FAIL));
    }
    res.json({ status: httpStatusText.SUCSSESS, data: course });    
    
});

module.exports = {
  getAllCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse
};
