var express = require("express");
var router = express.Router();
var passwordHash = require("password-hash");
var randtoken = require("rand-token").generator();
const { check, validationResult } = require("express-validator");

router.post(
  "/",
  [
    check("plan_id", "Plan Id is required").not().isEmpty(),
    check("user_id", "User Id is required").not().isEmpty(),
    check("search", "Search is required").not().isEmpty(),
    check("price", "Price is required").not().isEmpty(),
  ],
  async function (req, res, next) {
    const error = validationResult(req);
    if (!error.isEmpty()) {
      return res
        .status(400)
        .json({ status: false, data: "null", error: error.array() });
    }
    let subscriptionCheck = await req.DBfind("planBuy", {
      is_deleted: false,
      user_id: Number(req.body.user_id),
      expire: false,
    });
    console.log("subscriptionCheck", subscriptionCheck);
    if (subscriptionCheck && subscriptionCheck.status == false) {
      (req.body.search = Number(req.body.search)),
        (req.body.pending_search = Number(req.body.search)),
        (req.body.price = Number(req.body.price)),
        (req.body.status = true);
      req.body.expire = false;
      let subscription = await req.DBinsert("planBuy", req.body);
      return res.send(subscription);
    } else {
      return res.send({
        status: false,
        data: [],
        error: "Subscription Plan Exsisits",
      });
    }
  }
);

router.post(
  "/search",
  async function (req, res, next) {
    console.log("req.body", req.body);
    const error = validationResult(req);
    if (!error.isEmpty()) {
      return res
        .status(400)
        .json({ status: false, data: "null", error: error.array() });
    }
    let requestData = req.body;
    requestData.is_deleted = false;
    let result = await req.DBfind("report",requestData);
    return res.send(result);
    
  }
);

router.get("/", async (req, res) => {
  let subscription = await req.DBfind("subscription", { is_deleted: false });
  return res.send(subscription);
});

router.post(
  "/check",
  [check("user_id", "User Id is required").not().isEmpty()],
  async function (req, res, next) {
    console.log("req.body", req.body);
    const error = validationResult(req);
    if (!error.isEmpty()) {
      return res
        .status(400)
        .json({ status: false, data: "null", error: error.array() });
    }
    let subscription = await req.DBfind("planBuy", {
      is_deleted: false,
      user_id: Number(req.body.user_id),
      status: true,
    });
    if (subscription && subscription.status) {
      let subs = await req.DBfind("subscription", { is_deleted: false });
      let dataSubs = subscription.data;
      dataSubs.forEach((element) => {
        let planCheck = subs.data.filter((item) => item.id == element.plan_id);
        if (planCheck.length > 0) {
          element.planData = planCheck[0];
        } else {
          element.planData = {};
        }
      });
      return res.send({ status: true, data: dataSubs, error: null });
    } else {
      return res.send(subscription);
    }
  }
);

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
    let adminCheck = await req.DBupdate("subscription", req.body.id, {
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
    let adminCheck = await req.DBupdate("subscription", req.body.id, {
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
      desc: req.body.desc,
      price: req.body.price,
      duration: req.body.duration,
    };
    let adminCheck = await req.DBupdate("subscription", req.body.id, update);
    return res.send(adminCheck);
  }
);
router.get("/subs-history", async (req, res) => {
  let allAppOwner = await req.DBfind("appOwner", { is_deleted: false });
  let allPlan = await req.DBfind("subscription", { is_deleted: false });

  let subscription = await req.DBfind("subscriptionHistory", {
    is_deleted: false,
  });
  if (subscription && subscription.status) {
    let allData = subscription.data;
    allData.forEach((element) => {
      let ownerData = allAppOwner.data.filter(
        (item) => item.id == element.owner_id
      );
      let planData = allPlan.data.filter((item) => item.id == element.sub_id);
      if (planData.length > 0) {
        element.planData = planData[0];
      }
      if (ownerData.length > 0) {
        element.ownerData = ownerData[0];
      }
    });
    return res.send({ status: true, data: allData, error: null });
  }
});

module.exports = router;
