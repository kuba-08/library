const express = require("express");
const path = require("path");
const libraryRouter = require("./routes/libraryRouter");

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use('/', libraryRouter);

module.exports = app;