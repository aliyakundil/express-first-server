const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
const moment = require('moment');

require('dotenv').config();
const version = process.env.API_VERSION || "1.0.0";

// Middleware to parse JSON
app.use(express.json());

// time middleware
app.use((req, res, next) => {
  const start = new Date();

  const originalJson = res.json.bind(res);
  res.json = (body) => {
    const duration = Date.now() - start;
    res.setHeader('X-Response-Time', duration);
    return originalJson(body);
  };

  next();
})

// Add this before your routes
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next(); 
});

// TODO: Add your routes here
app.get('/', (req, res) => {
  // TODO: Send a JSON response with:
  res.json({ 
    message: 'Welcome to my Express server!',
    timestamp: moment().format(),
    version: version
  })
});

app.get('/about', (req, res) => {
  // TODO: Return JSON with:
  res.json({ 
    name: 'My Express API',
    description: "Learning Express.js",
    nodeVersion: process.version,
    expressVersion: require('express/package.json').version
  })
});

app.get('/health', (req, res) => {
  // TODO: Return status 200 with:
  res.status(200).json({ 
    status: "healthy",
    uptime: process.uptime(),
    timestamp: new Date(),
    memory: process.memoryUsage()
  })
});

app.post('/echo', (req, res) => {
  res.json(req.body)
});


// Add this AFTER all other routes
app.use((req, res) => {
  // TODO: Return status 404 with:
  res.status(404).json({
    error: "Not Found",
    message: "The requested resource was not found",
    path: req.path
  })
});


// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});