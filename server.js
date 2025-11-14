const express = require('express');
const fetch = require('node-fetch');
const app = express();

app.use(express.json());

app.post('/sendForm', async (req, res) => {
  try {
    const response = await fetch('https://script.google.com/macros/s/AKfycbxYUH4QDQN8c8mwftVPBuN-oS35yl1BiJEjfxtKYyOMrflodgsESSIrJJ9wtGYo1VKwwA/exec', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req.body)
    });
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.toString() });
  }
});

const listener = app.listen(process.env.PORT || 3000, () => {
  console.log('Your app is listening on port ' + listener.address().port);
});
