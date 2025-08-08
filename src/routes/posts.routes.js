const express = require("express");
const authmiddleware = require("../Middleware/auth.middleware")
const multer = require("multer")
const { createpostController } = require("../authController/createpostController");

const upload = multer({storage:multer.memoryStorage()})

const router = express.Router();

router.post("/",
     authmiddleware,
      upload.single("image"),
      createpostController );

module.exports = router;
