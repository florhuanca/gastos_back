const express = require('express')
const router = express.Router()

const { getMovimientos, addMovimientos, deleteMovimientos} = require('../controllers/movimientosController')

//Obtener movimientos
router.get('/', getMovimientos)

//Agregar Movimientos
router.post('/', addMovimientos)

//Borrar Movimientos
router.delete('/:id', deleteMovimientos)

module.exports = router