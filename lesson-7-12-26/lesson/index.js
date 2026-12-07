const express = require('express');
const app = express();
const port = 3000;
const path = require('path');

const logger = require("../middlewareStaticTask1/logger")
const {readFileSync} = require("fs");

const load_nav = function () {
    return readFileSync(__dirname + "/tpl/Nav.html", 'utf-8')
}

const replace_tags = function (page, tag, tpl) {
    const pg = readFileSync(path.join(__dirname, '/assets', page+'.html'),  'utf-8')
    return pg.replaceAll("{{"+tag+"}}", tpl )
}

app.use(express.static(path.join(__dirname, 'assets')))



const products = [
    { "id": 1, "name": "Laptop", "price": 1200 },
    { "id": 2, "name": "Phone", "price": 800 },
    { "id": 3, "name": "Tablet", "price": 600 }
];

app.get("/products", (req, res, next) => {

    let str = "";

    str =+ "<!DOCTYPE html>\n" +
        "<html lang=\"en\">\n" +
        "<head>\n" +
        "    <meta charset=\"UTF-8\">\n" +
        "    <title>Title</title>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<header>\n" +
        "\n" +
        "    <img src=\"./assets/node-js-icon-8.webp\" alt=\"\">\n" +
        "    <nav>\n" +
        "        <ul>\n" +
        "            <li>\n" +
        "                <a href=\"/\"> Home </a>\n" +
        "            </li>\n" +
        "            <li>\n" +
        "                <a href=\"/about.html\"> About </a>\n" +
        "            </li>\n" +
        "            <li>\n" +
        "                <a href=\"/contact.html\"> Contact </a>\n" +
        "            </li>\n" +
        "            <li>\n" +
        "                <a href=\"/products/\"> Products </a>\n" +
        "            </li>\n" +
        "        </ul>\n" +
        "    </nav>\n" +
        "</header>"

    str += '<div>'
    str += '<ul>'

    products.map((prod, index) => {

        console.log(index)
        str += "<li>";
            str += prod.id + " "
            str += prod.price  + " "
            str += prod.name + " "
        str += "</li>";
    })

    str += '</ul>'

    str += '<div>'

    str += "</body>\n" +
        "</html>"
    res.send(str)
} )


app.get('/products:id', (req, res, next) => {

})
app.use((req, res, next) => {
    res.status(404).sendFile(path.join(__dirname, 'assets', '404.html'));
});


app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
