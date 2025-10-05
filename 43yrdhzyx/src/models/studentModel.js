const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"],
  },
  age: {
    type: Number,
    required: [true, "Age is required"],
    min: [1, "Age must be positive"],
  },
  course: {
    type: String,
    required: [true, "Course is required"],
  },
});

module.exports = mongoose.model("Student", studentSchema);
