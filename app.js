const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// Serve static files from "public" folder
app.use(express.static(path.join(__dirname, 'public')));

// Additional routes for specific pages

// Serve index.html for the home route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public','index.html'));
});

// Start server
app.listen(port, () => {
  console.log(`✅ Server is running at: http://localhost:${port}`);
});
