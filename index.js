const express = require('express');
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Webhook Mercado Pago online!');
});

app.post('/webhook/mercadopago', (req, res) => {
  console.log('Notificação recebida:', JSON.stringify(req.body, null, 2));
  console.log('Query params:', req.query);
  res.status(200).send('OK');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
