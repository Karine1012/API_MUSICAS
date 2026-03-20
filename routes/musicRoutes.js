// routes/userRoutes.js 
const express = require('express'); 
const router = express.Router(); 
const musicController = require('../controllers/musicController'); 

// Lista todas as musicas
router.get('/', musicController.getMusic); 

// Cria uma nova musica (espera nome, cantor, anoLancamento, linkMusica no body)
router.post('/', musicController.createMusic); 

// Atualiza uma musica pelo ID (espera nome, cantor, anoLancamento, linkMusica no body)
router.put('/:id', musicController.updateMusic); 

// Remove uma musica pelo ID
router.delete('/:id', musicController.deleteMusic); 

module.exports = router;