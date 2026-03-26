const express = require('express');
const cors = require('cors');
const students = require('./routes/students');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.use('/api/students', students);

app.get('/', (req, res) => {
    res.json({ message: 'Students API is running' });
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});