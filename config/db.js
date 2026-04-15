const  mongoose = require('mongoose');
// 20rp1L2j53185mSy
// reayajuddinansari_db_user
const uri = "mongodb+srv://reayajuddinansari_db_user:20rp1L2j53185mSy@cluster0.0psiayw.mongodb.net/?appName=Cluster0";
// const client = new MongoClient(uri);

const connectDb = async () =>{
    await mongoose.connect(uri);
    console.log("connection success");
}
module.exports = connectDb