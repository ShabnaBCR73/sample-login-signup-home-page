const express = require('express')
const bcrypt = require('bcryptjs')

const User = require('../models/user')

const router = express.Router()

router.get('/', (rea,res) =>{
    res.redirect('login')
})

router.get('/signup', (req,res) => {
    res.render('signup')
})

router.post('/signup', async(req,res) => {
    const {name, email, password} = req.body
    const hashed = await bcrypt.hash(password, 10)

    const user = new User({
        name,
        email,
        password:hashed
    })

    await user.save()

    res.redirect('login')
})

router.get('/login', (req,res) => {
    res.render('login')
})

router.post('/login', async (req,res) => {
    const {email, password} = req.body
    const user = await User.findOne({email})

    if(!user){
        return res.send('user not found')
    }

    const valid = await bcrypt.compare(password, user.password)

    if(!valid){
        return res.send('wrong password')
    }

    req.session.user = user
    res.redirect('/home')

})

router.get('/home', (req,res) => {
    if(!req.session.user){
        return res.redirect('/login')
    }

    res.render('home', {user:req.session.user})
})

router.get('/logout', (req,res) => {
    req.session.destroy()
    res.redirect('login')
})

module.exports = router