const express = require('express');
const router = express.Router();
const User = require('../models/User');

/**
 * POST /register
 * Crée un nouvel utilisateur
 */
router.post('/register', async (req, res) => {
  const { email, password, role } = req.body;

  if (!email || !password || !role) {
    return res.status(400).json({ message: 'Champs manquants' });
  }

  try {
    // Vérifier si l'utilisateur existe déjà
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Utilisateur déjà existant' });
    }

    // Créer et sauvegarder le nouvel utilisateur
    const newUser = new User({ email, password, role });
    await newUser.save();

    res.status(201).json({
      message: 'Utilisateur créé avec succès',
      user: {
        _id: newUser._id,
        email: newUser.email,
        role: newUser.role
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

/**
 * POST /login
 */
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Champs manquants' });
  }

  try {
    const user = await User.findOne({ email });

    if (!user || user.password !== password) {
      return res.status(401).json({ message: 'Identifiants incorrects' });
    }

    if (user.role === 'USER') {
      return res.json({
        message: 'Bienvenue utilisateur',
        role: 'USER'
      });
    }

    if (user.role === 'ADMIN') {
      return res.json({
        message: 'Bienvenue administrateur',
        role: 'ADMIN'
      });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

/**
 * GET /users
 */
router.get('/users', async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

module.exports = router;
