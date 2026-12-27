const mongoose = require('mongoose');


mongoose.connect(process.env.dburl).then(()=>{
    console.log("Connection Succesfull");
}).catch((err)=>{
    console.log("connection unsuccessfull", err);
})