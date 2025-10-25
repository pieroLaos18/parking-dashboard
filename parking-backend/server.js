const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Estado inicial del estacionamiento
let estadoEstacionamiento = {
  distancia: 0,
  ocupado: false,
  ubicacion: "Entrada principal"
};

// Recibir datos del ESP32
app.post('/estacionamiento', (req, res) => {
  // Convertir ocupado a booleano por seguridad
  estadoEstacionamiento = {
    ...req.body,
    ocupado: req.body.ocupado === true || req.body.ocupado === "true"
  };
  console.log("Datos recibidos:", estadoEstacionamiento);
  res.sendStatus(200);
});

// React consulta el estado
app.get('/estacionamiento', (req, res) => {
  res.json(estadoEstacionamiento);
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor backend corriendo en http://localhost:${PORT}`);
});
