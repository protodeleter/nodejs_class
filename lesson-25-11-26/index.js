const os = require('os')

const fs = require('fs')

const express = require('express')
const app = express()
const port = process.env.PORT || 3000

app.get("/products/:productPrice", (req, res) => {

    const data = require("./data.js");
    const q = req.query;

    console.log(data.people)
    console.log(data.products)

    const result = [];

    data.products.map((value, index, array) => {

        if (value.price > )
    })

})

app.listen(port);
