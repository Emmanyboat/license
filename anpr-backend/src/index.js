require('dotenv').config();
const express = require('express');
const multer = require('multer');
const plateRoutes = require('./routes/plates');

const app = express();
const upload = multer({ dest: 'uploads/' });

app.use(express.json());
app.use('/api/plates', plateRoutes);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));