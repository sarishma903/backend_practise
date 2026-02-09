// mogoose 

const mongoose = require('mongoose');

const userModel = mongoose.Schema({
    firstName:{
        type: String,
        required: true
    },
    LastName: {
        type: String,
        required: true
    },
    email: {
         type: String,
        required: true
    },
    passwrord: {
         type: String,
        required: true
    },
    isAdmin: {
         type: String,
        default: false
    }
});

module.exports = userModel;
