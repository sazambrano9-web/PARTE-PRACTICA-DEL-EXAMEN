const express = require('express');
const router = express.Router();


const usuarios = [
  { id: 1, nombre: 'Sergio Zambrano', edad: 34 },
  { id: 2, nombre: 'Adrian Ortiz', edad: 35 }
];

// Endpoint GET con parámetro en la URL
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);

  const usuario = usuarios.find(u => u.id === id);

  if (!usuario) {
    return res.status(404).json({
      mensaje: 'Usuario no encontrado'
    });
  }

  res.json(usuario);
});

module.exports = router;
