import student from '../models/student.js';

export function getAllStudents(req, res) {
    student.find().then((students) => {
        res.json(students);
    }).catch((err) => {
        res.status(500).json({ error: err.message });
    });
}

export function createStudent(req, res) {
    const newStudent = new student(req.body);
    newStudent.save().then((savedStudent) => {
        res.status(201).json(savedStudent);
    }).catch((err) => {
        res.status(400).json({ error: err.message });
    }); 
}
