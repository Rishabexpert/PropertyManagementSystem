var express = require("express");
var router = express.Router();
var passwordHash = require("password-hash");
var randtoken = require("rand-token").generator();
const { check, validationResult } = require("express-validator");

router.post(
  "/",
  [
    check("name", "Name is required").not().isEmpty(),
    check("category_type", "Category Type is required").not().isEmpty(),
    check("img", "Image is required").not().isEmpty(),
  ],
  async function (req, res, next) {
    const error = validationResult(req);
    if (!error.isEmpty()) {
      return res
        .status(400)
        .json({ status: false, data: "null", error: error.array() });
    }

    let subscriptionCheck = await req.DBfind("category", {
      is_deleted: false,
      name: req.body.name,
    });
    if (subscriptionCheck && subscriptionCheck.status == false) {
      req.body.status = true;
      let subscription = await req.DBinsert("category", req.body);
      return res.send(subscription);
    } else {
      return res.send({
        status: false,
        data: [],
        error: "Category Plan Exsisits",
      });
    }
  }
);

router.get("/", async (req, res) => {
  let subscription = await req.DBfind("category", { is_deleted: false });
  return res.send(subscription);
});

router.post(
  "/delete",
  [check("id", "Id is required").not().isEmpty()],
  async function (req, res, next) {
    const error = validationResult(req);
    if (!error.isEmpty()) {
      return res
        .status(400)
        .json({ status: false, data: "null", error: error.array() });
    }
    let adminCheck = await req.DBupdate("category", req.body.id, {
      is_deleted: true,
    });
    return res.send(adminCheck);
  }
);

router.post(
  "/status",
  [check("id", "Id is required").not().isEmpty()],
  async function (req, res, next) {
    const error = validationResult(req);
    if (!error.isEmpty()) {
      return res
        .status(400)
        .json({ status: false, data: "null", error: error.array() });
    }
    let adminCheck = await req.DBupdate("category", req.body.id, {
      status: req.body.status,
    });
    return res.send(adminCheck);
  }
);

router.post(
  "/update",
  [check("id", "Id is required").not().isEmpty()],
  async function (req, res, next) {
    const error = validationResult(req);
    if (!error.isEmpty()) {
      return res
        .status(400)
        .json({ status: false, data: "null", error: error.array() });
    }
    let update = {
      name: req.body.name,
      category_type: req.body.category_type,
      img: req.body.img,
    };
    let adminCheck = await req.DBupdate("category", req.body.id, update);
    return res.send(adminCheck);
  }
);

module.exports = router;
