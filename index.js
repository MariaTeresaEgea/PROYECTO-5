const express = require('express');
const { connect } = require('./utils/db');

// Conectamos a la base de datos
connect();

const server = express();
const PORT = 3000;

// Middleware para leer JSON en body (POST y PUT)
server.use(express.json());

// Importamos las rutas
const movieRoutes = require('./routes/movies.routes');

// Usamos las rutas
server.use('/movies', movieRoutes);

// Ruta raíz opcional
server.get('/', (req, res) => {
  res.send('API Movies funcionando');
});

// Arranque del servidor
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});