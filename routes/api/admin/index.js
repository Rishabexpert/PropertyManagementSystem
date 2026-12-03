var express = require("express");
var router = express.Router();
var passwordHash = require("password-hash");
var randtoken = require("rand-token").generator();
const { check, validationResult } = require("express-validator");



var category = require('./category');

router.use('/category',category);




module.exports = router;
