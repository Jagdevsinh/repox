const express = require('express');
const Sequelize = require('sequelize');

const studentRoutes = require('./studentroute');
const app = express();
const PORT = 8000;

app.use(express.json());
app.use('/students', studentRoutes);

app.listen(8000, () => {
    console.log('Server is running on http://localhost:80');
});