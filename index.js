const express = require('express');
const app = express();
const path = require('path');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));// for every request static files will be served from the public folder
app.set('view engine', 'ejs');


app.get('/', (req, res) => {
  res.render('index', { title: 'Home' });
});
app.get('/profile/:username', (req, res) => {
    res.send(`This is the ${req.params.username} profile page`);
});

app.get('/author/:username/:age', (req, res) => {
    res.send(`This is the ${req.params.username} author page with age ${req.params.age}`);
    // res.send(req.params);
});
app.listen(3000, () => {        
  console.log('Server is running on port 3000');
});