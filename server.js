const express = require('express');
const app = express();
const port = 3000;

// Serve static files (CSS)
app.use(express.static('public'));

// Middleware to check working hours
function checkWorkingHours(req, res, next) {
  const now = new Date();
  const day = now.getDay(); // 0 = Sunday, 6 = Saturday
  const hour = now.getHours();

  // Monday to Friday (1-5), between 9 and 17
  if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
    next();
  } else {
    res.status(403).send('<h1>Sorry, the site is only available during working hours (Mon-Fri, 9am-5pm)</h1>');
  }
}

app.use(checkWorkingHours);

// Set EJS as templating engine
app.set('view engine', 'ejs');

// Routes
app.get('/', (req, res) => {
  res.render('home', { title: 'Home' });
});

app.get('/services', (req, res) => {
  res.render('services', { title: 'Our Services' });
});

app.get('/contact', (req, res) => {
  res.render('contact', { title: 'Contact Us' });
});

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
