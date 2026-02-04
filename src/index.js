require('dotenv').config(); // loads .env variables into process.env
const express = require('express');
const studentsRouter = require('./routes/students');

const app = express();

app.use(express.json());
app.use('/students', studentsRouter);

// Export the Express app as an HTTP function
exports.studentsApi = app;