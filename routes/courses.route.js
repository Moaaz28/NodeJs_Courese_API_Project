const express = require('express');
const validationSchema = require('../middlewares/validationSchema');

const router = express.Router();
const courseControllers = require('../controllers/courses.controller');

const verifyToken = require('../middlewares/verifyToken');
const allowedTo = require('../middlewares/allowedTo');



router.route('/')
        .get(courseControllers.getAllCourses)
        .post( verifyToken, validationSchema(), courseControllers.createCourse);

router.route('/:id')
        .get(courseControllers.getCourseById)
        .patch(verifyToken, validationSchema(), courseControllers.updateCourse)
        .delete(verifyToken, allowedTo('ADMIN', 'MANAGER'),courseControllers.deleteCourse);



module.exports = router;