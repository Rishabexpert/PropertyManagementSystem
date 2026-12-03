var express = require("express");
var router = express.Router();
var passwordHash = require("password-hash");
const path = require("path");
var randtoken = require("rand-token").generator();
const { check, validationResult } = require("express-validator");

const baseImgUrl = 'http://128.199.25.86:5001/uploads/propertyimg/';

var image = '';

var multer = require("multer");

var storage = multer.diskStorage({
  destination: (req, file, cb) => {
    console.log(file);
    // cb(null, "uploads/propertyimg");
    // cb(null, path.join(__dirname, 'uploads/propertyimg'));
    cb(null, path.join(__dirname, '../../../uploads/propertyimg'));
    // console.log(path.join(__dirname, 'uploads/propertyimg'));
    // cb(null,  "/home/omcab/public_html/frontend/buildd/uploads/carimg");
  },
  filename: (req, file, cb) => {
    console.log(file);
    if(file.fieldname == 'image')
   {
      var filetype = "";
      if (file.mimetype === "image/gif") {
        filetype = "gif";
      }
      if (file.mimetype === "image/png") {
        filetype = "png";
      }
      if (file.mimetype === "image/jpeg") {
        filetype = "jpg";
      }
      pro_img =
        "user-" +
        Math.floor(100000 + Math.random() * 900000) +
        "-" +
        Date.now() +
        "." +
        filetype;

      image = pro_img;

      console.log("img_array", image);
      cb(null, pro_img);
    }
  },
});
var upload = multer({ storage: storage });

const splite = (items, splite_data) => {
  var scanResults = {};
  Object.keys(items).forEach(async function (index) {
    if (splite_data != index) {
      scanResults[index] = items[index];
    }
  });
  return scanResults;
};

router.post(
  "/register",
  [
    check("firstname", "First Name is required").not().isEmpty(),
    check("lastname", "Last Name is required").not().isEmpty(),
    check("email", "E-mail is required").not().isEmpty().isEmail(),
    check("password", "Password is required").not().isEmpty()
  ],
  async function (req, res, next) {
    const error = validationResult(req);
    if (!error.isEmpty()) {
      return res
        .status(400)
        .json({ status: false, data: "null", error: error.array() });
    }

    let obj = { email: req.body.email };
    let adminCheck = await req.DBfind("p_user", obj);
    if (adminCheck && adminCheck.status) {
      return res.send({ status: false, data: null, error: "Email Exsisits" });
    } else {
      req.body.password = passwordHash.generate(req.body.password);
      req.body.status = true;
      req.body.token = randtoken.generate(
        150,
        "abcdefghijklnmopqrstuvwxyz#$~!@%^&*_-+1234567890"
      );
      let user = await req.DBinsert("p_user", req.body);
      return res.send(user);
    }
  }
);

router.post(
  "/login",
  [
    check("email", "E-mail is required").not().isEmpty().isEmail(),
    check("password", "Password is required").not().isEmpty(),
  ],
  async function (req, res, next) {
    const error = validationResult(req);
    if (!error.isEmpty()) {
      return res
        .status(400)
        .json({ status: false, data: "null", error: error.array() });
    }

    let obj = { email: req.body.email ,is_deleted:false};
    let adminCheck = await req.DBfind("p_user", obj);
    if (adminCheck && adminCheck.status) {
      if (passwordHash.verify(req.body.password, adminCheck.data[0].password)) {
        return res.send({
          status: true,
          data: adminCheck.data[0],
          error: null,
        });
      } else {
        return res.send({
          status: false,
          data: null,
          error: "Invalid Password",
        });
      }
    } else {
      return res.send({
        status: false,
        data: null,
        error: "Invalid E-Mail Id",
      });
    }
  }
);

router.post(
  "/get-profile",
  [
    check("id", "ID is required").not().isEmpty()
  ],
  async function (req, res, next) {
    const error = validationResult(req);
    if (!error.isEmpty()) {
      return res
        .status(400)
        .json({ status: false, data: "null", error: error.array() });
    }

    let obj = { id: req.body.id ,is_deleted:false};
    let userCheck = await req.DBfind("p_user", obj);
        return res.send(userCheck)
       
  }
);

router.post(
  "/update-profile",upload.single("image"),
  [check("id", "Id is required").not().isEmpty()],
  async function (req, res, next) {
    const error = validationResult(req);
    if (!error.isEmpty()) {
      return res
        .status(400)
        .json({ status: false, data: "null", error: error.array() });
    }
    let update = {
      firstname: req.body.firstname,
      lastname: req.body.lastname,
      email: req.body.email,
      image: image,
      linkedin:req.body.linkedin,
      website:req.body.website,
      about:req.body.about

    };
    // req.body.image=image;
    console.log(update);
    let key = {
      id:Number(req.body.id)
    }
    let updateuser = await req.DBCupdate("p_user", key, update);
    return res.send(updateuser);
  }
);

router.post(
  "/profile-update",upload.single("image"),
  [check("id", "Id is required").not().isEmpty()],
  async function (req, res, next) {
    const error = validationResult(req);
    if (!error.isEmpty()) {
      return res
        .status(400)
        .json({ status: false, data: "null", error: error.array() });
    }
    req.body.image=image
    let updatepro = await req.DBCupdate("p_user",{id:req.body.id},req.body);
    return res.send(updatepro);

  }
);


router.post(
  "/update",
  [check("edit_id", "Id is required").not().isEmpty()],
  async function (req, res, next) {
    const error = validationResult(req);
    if (!error.isEmpty()) {
      return res
        .status(400)
        .json({ status: false, data: "null", error: error.array() });
    }
    let edit_id = req.body.edit_id;
    let update = req.body;
    update = splite(update, "_id");
    update = splite(update, "id");
    update = splite(update, "edit_id");
    let adminCheck = await req.DBupdate("p_user", edit_id, update);
    return res.send(adminCheck);
  }
);

router.post(
  "/update-pass",
  [
    check("id", "Id is required").not().isEmpty(),
    check("password", "Password is required").not().isEmpty(),
    check("old_pass", "Old Password is required").not().isEmpty(),
  ],
  async function (req, res, next) {
    const error = validationResult(req);
    if (!error.isEmpty()) {
      return res
        .status(400)
        .json({ status: false, data: "null", error: error.array() });
    }

    let adminCheck = await req.DBfind("p_user", {
      id: req.body.id
    });
    
    if (adminCheck && adminCheck.status) {
      if (passwordHash.verify(req.body.old_pass, adminCheck.data[0].password)) {
        let update = {
          password: passwordHash.generate(req.body.password),
        };
        let key = {
          id:req.body.id
        }
        let updatePass = await req.DBCupdate("p_user", key, update);
        return res.send(updatePass);
      } else {
        return res.send({
          status: false,
          data: null,
          error: "Invalid Old Password",
        });
      }
    } else {
      return res.send({
        status: false,
        data: null,
        error: "Invalid User",
      });
    }
  }
);

var subscription = require('./subscription');
var report = require('./report');
var property = require('./property');


router.use("/plan",subscription);
router.use("/report",report);
router.use("/property",property);

module.exports = router;
