
require('dotenv').config();
const httpStatusText = require('./utils/httpStatusText');
const AppError = require('./utils/appError');
const express = require('express');
const app = express();
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');


app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

mongoose.connect(process.env.Mongo_url).then(() => {
    console.log('Connected to MongoDB');
}).catch((err) => {
    console.error('Error connecting to MongoDB', err);
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());


const coursesRouter = require('./routes/courses.route');
const usersRouter = require('./routes/users.route');

app.use('/api/courses', coursesRouter);
app.use('/api/users', usersRouter);

app.use((req, res, next) => {
  return next(new AppError('Resource not found', httpStatusText.NOT_FOUND, 404));
});

app.use((err, req, res, next) => {
  res.status(err.statusCode || 500).json({
    status: err.statusText || httpStatusText.ERROR,
    data: { Error: err.message || 'Internal Server Error', details: err.errors || null }
  });
});


app.listen(process.env.Port, () => {
  console.log(`Server is running on http://localhost:${process.env.Port || 3000}`);
});

