const express = require('express');
const router = express.Router();
const students = require('../data/students');

router.get('/', (req, res) => {
    res.status(200).json(students);
});

router.get('/:id', (req, res) => {
    const student = students.find(s => s.id === req.params.id);
    if (!student) {
        return res.status(404).json({ message: 'Student not found' });
    }
        res.status(200).json(student);
});

router.post('/', (req, res) => {
    const { id, name, course, year } = req.body;

    if (!id || !name || !course || !year) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    const exist = students.find(s => s.id === id);
    if (exist) {
        return res.status(400).json({ message: 'Student ID already exists' });
    }

    const newStudent = { id, name, course, year: Number(year) };
    students.push(newStudent);
    res.status(201).json(newStudent);
});

router.put('/:id', (req, res) => {
    const index = students.findIndex((s) => s.id === req.params.id);
    if (index === -1) {
        return res.status(404).json({ message: 'Student not found' });
    }   

    const { name, course, year } = req.body;
    students[index] = { ...students[index], name, course, year: Number(year) };
    res.status(200).json(students[index]);
});

router.delete('/:id', (req, res) => {
    const index = students.findIndex((s) => s.id === req.params.id);
    if (index === -1) {
        return res.status(404).json({ message: 'Student not found' });
    }  

    const deleted = students.splice(index, 1);
    res.status(200).json(({ message: 'Student deleted', student: deleted[0] }));
});

module.exports = router;