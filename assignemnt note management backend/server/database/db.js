require('dotenv').config();
const mongoose=require('mongoose');

//mongoose.connect(process.env.MONGODB_URI)

const connecttoDb=async()=>{
    try{
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('connected to mongodb')
    }catch(err){
    console.log("error in connection",err)
}
}

module.exports=connecttoDb;
