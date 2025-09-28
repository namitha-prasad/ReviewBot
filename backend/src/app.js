const express = require('express');
const cors = require('cors');
const aiRoutes = require('./routes/ai.routes');

const app = express();

app.use(cors()); // Allow frontend requests
app.use(express.json());

app.get('/', (req, res) => res.send('Hello World'));
app.use('/ai', aiRoutes);

module.exports = app;
