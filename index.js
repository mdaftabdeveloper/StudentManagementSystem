const express = require('express');
const dbConnect = require('./utlils/dbConnection');
const path = require('path');
const app = express();
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: false }));
app.set('view engine', 'ejs');
app.set('views', path.resolve('./views'));
require("dotenv").config();
const loginRoute = require('./routes/login');
dbConnect();
app.use(loginRoute);
const makeAdmin = require('./utlils/makeAdmin');
makeAdmin();
const adminRoute = require('./routes/admin');
app.use(adminRoute);



app.listen(process.env.PORT, (err) => {
    if (err)
        console.log(err);
    else
        console.log("Server is running on PORT", process.env.PORT);
});