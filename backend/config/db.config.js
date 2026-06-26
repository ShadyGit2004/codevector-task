const mongoose = require("mongoose")

async function connectDb(url) {
   await mongoose.connect(url).then(()=>console.log("Connected toDB!")).catch((e)=>{console.log(e)})
}

module.exports = connectDb