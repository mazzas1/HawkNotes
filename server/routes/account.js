const express = require('express');
const Account = require('../models/account');
const router = express.Router();

router.get('/', (req, res) => {
    try{
        const users = UserActivation.getUsers();
        res.send(users);
    }catch(err){
        res.status(401).send({message: error.message});
    }
});

module.exports = router;