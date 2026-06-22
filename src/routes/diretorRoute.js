const express = require('express');
const router = express.Router();
const DiretorController = require('../controllers/diretorController');

router.get('/', DiretorController.findAllDiretores);
router.post('/', DiretorController.createDiretor);

module.exports = router;