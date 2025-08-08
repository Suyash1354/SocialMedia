const Mongooes = require("mongoose")

const userSchema = new Mongooes.Schema({

    username:{
        type:String,
        require:true,
        unique:true

    },

    password:{
        type:String,
        require:true
    }
})

const userModel = Mongooes.model("user",userSchema)

module.exports = userModel