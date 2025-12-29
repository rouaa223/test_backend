const express = require('express');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');

const app = express();

// Middleware
app.use(express.json());

// Connexion MongoDB
connectDB();

// Routes
app.use('/', authRoutes);

// Serveur
app.listen(3000, () => {
  console.log('Serveur lancé sur http://localhost:3000');
});
