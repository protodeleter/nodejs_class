const express = require('express');
const logger = require('./logger')
const authorise = require('./authorise')
const app = express();
const port = 3000;

// Middleware for processing JSON request bodies
app.use(express.json())

// Example of a list of users for checking authorization
const users = [
    { username: 'admin123', password: 'admin123', role: 'admin' },
    { username: 'admin234', password: 'admin234', role: 'admin' },
    { username: 'user123', password: 'user123', role: 'user' },
    { username: 'user678', password: 'user678', role: 'user' },
];

// Storage of the currently authorized user
let currentUser = null;





app.post('/login', (req, res, next) => {
    currentUser = authorise(req,res,next,users)
    if (currentUser.length > 0 ) {
        res.json([{"message" : "Login successfull", "user": currentUser}])
    } else {
        res.json([{"message" : "Login Failed", "user": currentUser}])
    }
    res.end();
});


// app.post('/admin-login', (req, res, next) => {
//
//     currentUser = authorise(req,res,next,users)
//
//     if (currentUser.length > 0 ) {
//         res.json([{"message" : "Login successfull", "user": currentUser}])
//     } else {
//         res.json([{"message" : "Login Failed", "user": currentUser}])
//     }
//
//     res.end();
// });


// Start the server
app.listen(port, () => {
    console.log(`The application is running on port ${port}`);
});