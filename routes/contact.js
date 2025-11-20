const express = require('express');
const router = express.Router();

// Endpoint para el formulario de contacto
router.post('/', (req, res) => {
  const { name, email, message } = req.body;
  console.log('Nuevo mensaje de contacto:', req.body);
  // Próximamente integrar una base de datos o un servicio de correo
  res.json({ success: true, message: '¡Gracias por contactarnos! Nos comunicaremos contigo a la brevedad.' });
});

module.exports = router;
