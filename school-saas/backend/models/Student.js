// backend/src/models/Student.js

import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    class: {
      type: String,
      required: true,
    },

    totalFee: {
      type: Number,
      required: true,
    },

    paidAmount: {
      type: Number,
      default: 0,
    },

    monthsPending: {
      type: Number,
      default: 0,
    },

    schoolId: {
      type: String,
      required: true, // SaaS system 🔥
    },
  },
  { timestamps: true }
);

export default mongoose.model("Student", studentSchema);