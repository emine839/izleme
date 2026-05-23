const express = require('express');
const app = express();
app.use(express.json());

app.post('/bot', (req, res) => {
  const update = req.body;
  if (update.message) {
    console.log("Yeni mesaj:", update.message.text);
  }
  res.sendStatus(200);
});

app.listen(process.env.PORT || 3000, () => console.log("Webhook çalışıyor..."));
