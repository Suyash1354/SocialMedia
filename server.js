const app = require("./src/app")
const ConectToDb = require("./src/db/db")



ConectToDb()

app.listen(4000,()=>{
    console.log("Server is running");
    
})