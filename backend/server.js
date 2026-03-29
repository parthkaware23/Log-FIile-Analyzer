const express = require("express");

const readLogs = require("./logReader")
const tokenize = require("./lexer");
const parse = require("./parser");
const execute = require("./executor");

const app = express();
app.use(express.json());

app.post("/query",(req,res)=>{

    const query = req.body.query;

    const tokens = tokenize(query);

    const parsedQuery = parse(tokens);

    const logs = readLogs();

    const result = execute(parsedQuery,logs);

    res.json(result);

});

app.get('/',(req,res)=>{
    res.send("Hello");
})

app.listen(3000,()=>{
    console.log("Server running on port 3000");
});