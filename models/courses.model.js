const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const courseSchema = new Schema({
  name: {
    type: String,
    required: true,
    minlength: 3
  },
  price: {
    type: Number,
    required: true,
    min: 0
  }
});

const Course = mongoose.model('Course', courseSchema);

module.exports = Course;

