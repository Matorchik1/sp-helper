const express = require('express');
const router = express.Router();
const nameController = require('../controllers/nameController');

// Отримати кличний відмінок по імені
router.get('/vocative', nameController.getVocative);

// Отримати всі імена
router.get('/', nameController.getAllNames);

// routes/nameRoutes.js
router.get('/variant/:name', nameController.getNameByVariant);


// Додати нове ім'я
router.post('/', nameController.addName);

// Оновити ім'я
router.put('/:id', nameController.updateName);

// Видалити ім'я
router.delete('/:id', nameController.deleteName);

module.exports = router;
