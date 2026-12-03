var express = require("express");
var router = express.Router();

var admin = require("./api/admin/index");
var user = require('./../routes/api/user');



router.use("/admin", admin);
router.use("/user",user);


module.exports = router;
