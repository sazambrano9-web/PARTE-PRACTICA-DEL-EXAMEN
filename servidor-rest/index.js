const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

// HABILITAR CORS
app.use(cors());

// Permitir JSON
app.use(express.json());

// Rutas
const usuariosRoutes = require('./routes/usuarios');
app.use('/usuarios', usuariosRoutes);

// Ruta base
app.get('/', (req, res) => {
  res.send('Servidor REST funcionando correctamente');
});

// Levantar servidor
app.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});

