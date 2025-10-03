const express = require('express');
const router = express.Router();
const itemController = require('../controllers/item.controller');
const auth = require('../middlewares/auth.middleware');

router.use(auth); // proteger todas las rutas a continuación

router.post('/', itemController.create);
router.get('/', itemController.list);
router.get('/:id', itemController.getOne);
router.put('/:id', itemController.update);
router.delete('/:id', itemController.remove);

module.exports = router;
