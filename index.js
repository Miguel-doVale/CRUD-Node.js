const express = require('express')
const app = express();
const port = 3080
const appCustom = require("./config/appCustom")

appCustom(app, express)

app.listen(port, (error) => { 
    if(error){
        console.log("Deu erro")
        return;
    }
    console.log("Abriu")
});