const express = require("express")
const userModel = require("../Model/userModel")
const {regeisterControl,loginController} = require("../authController/authController")

const router = express.Router()


router.post("/register",regeisterControl)
router.post("/login",loginController)


module.exports = router