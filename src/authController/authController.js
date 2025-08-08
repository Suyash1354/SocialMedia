  const userModel = require("../Model/userModel");
  const jwt = require("jsonwebtoken");
  const bcrypt = require("bcrypt")

  async function regeisterControl(req, res) {
    const { username, password } = req.body;

    const isUserExsit = await userModel.findOne({
      username,
    });

    if (isUserExsit) {
      return res.status(400).json({
        message: "User Already Exist",
      });
    }

    const user = await userModel.create({
      username,
      password: await bcrypt.hash(password,10)
    });

    const token = jwt.sign(
  { id: user._id },
  process.env.JWTSecretKey
);


    res.cookie("token", token);

    res.status(201).json({
      message: "User data has created at Database Succefully",
      user,
    });
  }

  async function loginController(req, res) {
    const { username, password } = req.body;

    const user = await userModel.findOne({
      username,
    });

    if (!user) {
      return res.status(409).json({
        message: "User not found",
      });
    }

    const isPassValid = await  bcrypt.compare(password,user.password);

    if (!isPassValid) {
      return res.status(409).json({
        message: "Invalid Pass",
      });
    }

    const token = jwt.sign(
  { id: user._id },
  process.env.JWTSecretKey
);


      res.cookie("token",token)

      res.status(201).json({
      message: "User Login Succ",
      user:{
          username : user.username,
          id: user._id
      }
    });
  }

  module.exports = {
    regeisterControl,
    loginController   
  };
