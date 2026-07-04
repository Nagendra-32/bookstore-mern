const express = require("express");

const app = express();
app.get("/", (req, res) => {
    res.send("Welcome to Book Store API");
});
module.exports = app;