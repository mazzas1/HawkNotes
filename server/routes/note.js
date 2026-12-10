const express = require('express')
const Note = require('../models/note')
const router = express.Router()

router.get('/getNote', async (req, res) =>{
    try{
        const note = UserActivation.getNote();
        res.send(Note);
    }catch(err){
        res.status(401).send({message: err.message});
    }
});
router.post('/createNote', async (req, res) => {
    try {
        const note = await Note.createNote(req.body)
        res.send({note})
    } catch(err) {
        res.status(401).send({message: err.message})
    }
})


module.exports = router;