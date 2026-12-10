const express = require("express")
const Account = require("../models/account.js")
const router = express.Router()

router

.get('/getAllUsers', async (req, res) => {
    try {
        const Accounts = await Account.getAllUsers()
        res.send(Accounts)
    } catch(err) {
        res.status(401).send({message: err.message})
    }
})

.post('/register', async (req, res) => {
    try {
        const account = await Account.register(req.body)
        res.send({...account, password: undefined})
    } catch(err) {
        res.status(401).send({message: err.message})
    }
})

.post('/login', async (req, res) => {
    try {
        const account = await Account.login(req.body)
        res.send({...account, password: undefined})
    } catch(err) {
        res.status(401).send({message: err.message})
    }
})

module.exports = router