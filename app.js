const express = require('express')
const mongoose = require('mongoose')
const session = require('express-session')
const bodyparser = require('body-parser')

const authRoutes = require('./routes/auth')

const app = express();

app.set('view engine', 'hbs')
app.use(bodyparser.urlencoded({extended:true}))

app.use(session({
    secret:'secretkey',
    resave:false,
    saveUninitialized:true
}))

mongoose.connect('mongodb://127.0.0.1:27017/loginDB')
.then(() => console.log('mongodb connected'))

app.use('/', authRoutes)

app.listen(3000, () => {
    console.log('server started')
})