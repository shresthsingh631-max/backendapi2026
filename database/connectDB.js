const mongoose = require('mongoose');
const liveMongodb = "mongodb+srv://shresthsingh631_db_user:ram123@cluster0.ha1aiwi.mongodb.net/aistudent?appName=Cluster0"
const localdb = "mongodb://127.0.0.1:27017/aistudent"
const connectDB = async () => {
    try{
        const com = await mongoose.connect(liveMongodb);
        console.log("mongodb connect")


    }catch (error){
        console.log(error)
    }
}
module.exports = connectDB