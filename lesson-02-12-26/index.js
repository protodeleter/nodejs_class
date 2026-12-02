const express = require('express')
const fs = require('fs')
const app = express();
const port = 3000;

let curTpl = null;

const loadTpl = function (req, res, next) {

    console.log(req.baseUrl === "/users")
    if (req.baseUrl === "/users") {
        curTpl= fs.readFileSync(__dirname + "/tpl/Users.html", 'utf-8');
    } else {
        curTpl= fs.readFileSync(__dirname + "/tpl/Others.html", 'utf-8');
    }
    next();
}

app.use('/users', loadTpl);
app.use('/not-users', loadTpl)
app.get('/users', (req, res, next) => {
    res.end(curTpl)
})

app.get('/not-users', (req, res, next) => {
    res.end(curTpl)
})

app.listen(3000, () => {

})