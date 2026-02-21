const express = require("express");
const router = express.Router();
const studentController = require("./students-controller");
const { validateRequest } = require("../../utils");
const { createStudentSchema, updateStudentSchema, studentStatusSchema, getAllStudentsSchema } = require("./students-schema");


router.get("", validateRequest(getAllStudentsSchema), studentController.handleGetAllStudents);
router.post("", validateRequest(createStudentSchema), studentController.handleAddStudent);
router.get("/:id", studentController.handleGetStudentDetail);
router.post("/:id/status", validateRequest(studentStatusSchema), studentController.handleStudentStatus);
router.put("/:id", validateRequest(updateStudentSchema), studentController.handleUpdateStudent);

module.exports = { studentsRoutes: router };
