const mongoose = require('mongoose');

const Hero=mongoose.model('Hero',{
    name: { type: String, required: true },
    power: { type: String, required: true },
    image: { type: String, required: true }
});

module.exports=Hero;