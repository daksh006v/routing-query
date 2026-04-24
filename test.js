require('dotenv').config();
const mongoose = require('mongoose');
const app = require('./src/app');

const PORT = 5001;
let server;

async function start() {
  await mongoose.connect(process.env.MONGO_URI);
  server = app.listen(PORT, async () => {
    console.log(`Test Server running on port ${PORT}`);
    
    // Test POST /api/notes
    try {
      const fetch = (await import('node-fetch')).default || global.fetch;
      const res = await fetch(`http://localhost:${PORT}/api/notes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: 'Test Note',
          content: 'Test content'
        })
      });
      const data = await res.json();
      console.log('Status:', res.status, 'Data:', data);
    } catch (e) {
      console.error(e);
    }

    console.log("Tests done.");
    server.close();
    mongoose.connection.close();
    process.exit(0);
  });
}

start();
