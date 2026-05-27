const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

app.use(express.static(__dirname));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'ubicuos_final.html'));
});

app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'ubicuos_final.html'));
});

app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  res.status(500).send('Error interno del servidor');
});

app.listen(PORT, () => {
  console.log(`UBICUOS sirviendo en http://localhost:${PORT}`);
});
