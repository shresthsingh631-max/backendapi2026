const mongoose = require('mongoose');

const Userschema = new mongoose.Schema({
    name:{
        type:String
    },
    email:{
        type:String
    },
    password:{
        type:String

    },
    role:{
        type:String,
        default:"user"
    }

},{timeseries:true})

const UserModel = mongoose.model('User',Userschema)
module.exports  = UserModel