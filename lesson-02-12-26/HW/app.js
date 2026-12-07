const fs = require('fs');
const express = require('express');
const app = express();
const PORT = 3000;


app.use(express.json())

let current_user = null;

const users = [
  { username: 'user1', password: 'password1', role: 'admin' },
  { username: 'user2', password: 'password2', role: 'user' },
  { username: 'user3', password: 'password3', role: 'user' }
];

const loggerMiddleware = (req, res, next) => {
    console.log(`Request Method: ${req.method}, Request URL: ${req.url}`);

    fs.createWriteStream(__dirname + '/request.log', { flags: 'a' }).write(`Request Method: ${req.method}, Request URL: ${req.url}\n`);
    next();
}

app.use(loggerMiddleware);

app.post('/login/', (req, res, next) => {

    if(req.body.username && req.body.password) {

        current_user = users.find(user => user.username === req.body.username && user.password === req.body.password);

    }
    console.log(current_user)

  res.send('Hello, World!');
});

app.post('/admin-login/', (req, res, next) => {

    if ( current_user && current_user.role === 'admin') {
        res.send('Admin login successful');
    } else {
        res.status(403).send('Access denied. Admins only.');
    }

})



app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});