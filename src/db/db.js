const Mongooes = require("mongoose")

function ConectToDb(){

    Mongooes.connect(process.env.MongooseURL)
    .then(()=>{
        console.log("Database Connected");
    })
   .catch(err=>{
     console.log("Database not Connected",err)
   })
}

module.exports = ConectToDb