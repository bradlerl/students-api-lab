const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const students = require('../data/students');

router.use(auth);

router.get('/', (req, res) => {
    res.json(students);
});

router.get('/:id', (req, res) => {
    const student = students.find(s => s.id === Number(req.params.id));

    if (!student) {
        return res.status(404).json({ error: 'Student not found' });
    }

    res.json(student);
});

router.post('/', (req, res) => {
    const newStudent = {
        id: students.length + 1,
        ...req.body
    };

    students.push(newStudent);
    res.status(201).json(newStudent);
});

module.exports = router;