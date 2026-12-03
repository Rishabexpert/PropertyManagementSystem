var express = require("express");
var router = express.Router();
var passwordHash = require("password-hash");
var randtoken = require("rand-token").generator();
const path = require("path");
const { check, validationResult } = require("express-validator");
let State = require('country-state-city').State;
let Country = require('country-state-city').Country;
let City = require('country-state-city').City;
var zipcodes = require('zipcodes');
var geo2zip = require('geo2zip');
const zips = require("zips");
var zcta = require("us-zcta-counties");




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
    if (file.fieldname == 'image') {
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
        "prop-" +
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
  "/addgeneral", upload.single("image"),
  async function (req, res, next) {
    const error = validationResult(req);
    if (!error.isEmpty()) {
      return res
        .status(400)
        .json({ status: false, data: "null", error: error.array() });
    }
    if (req.body.propID == '') {
      let transactionId = `${new Date().getDate()}${new Date().getHours()}${new Date().getSeconds()}${new Date().getMilliseconds()}`;
      req.body.propID = transactionId;
      req.body.image = image;
      req.body.user_id = Number(req.body.user_id);
      req.body.subpropertytype = JSON.parse(req.body.subpropertytype);
      req.body.zoning = JSON.parse(req.body.zoning);
      req.body.location = JSON.parse(req.body.location);
      if(req.body.timeframe!='' && typeof req.body.timeframe !='undefined')
      {
        req.body.timeframe = JSON.parse(req.body.timeframe);
      }
      let user = await req.DBinsert("p_property", req.body);
      return res.send(user);
    }
    else {
      let propID = req.body.propID;
      let key = { propID: propID };
      req.body.user_id = Number(req.body.user_id);
      req.body.image = image;
      req.body.subpropertytype = JSON.parse(req.body.subpropertytype);
      req.body.zoning = JSON.parse(req.body.zoning);
      req.body.location = JSON.parse(req.body.location);
      if(req.body.timeframe!='' && typeof req.body.timeframe !='undefined')
      {
        req.body.timeframe = JSON.parse(req.body.timeframe);
      }
      let data = await req.DBCupdate("p_property", key, req.body);
      return res.send(data);
    }

  }
);

router.post(
  "/addfinancial",
  [
    // name must be an isString
    check("propid", "PRoperty Id is required").not().isEmpty(),
  ],
  async function (req, res, next) {
    const error = validationResult(req);
    if (!error.isEmpty()) {
      return res
        .status(400)
        .json({ status: false, data: "null", error: error.array() });
    }
    let obj = { propID: req.body.propid };
    let data_check = await req.DBfind("p_property", obj);

    if (data_check.data.length > 0) {
      let propID = req.body.propid;
      let key = { propID: propID };
      let data = await req.DBCupdate("p_property", key, req.body);
      return res.send(data);
    }
    // else
    // {
    //   req.body.propID = req.body.propid;
    //   let user = await req.DBinsert("p_property", req.body);
    //   return res.send(user);
    // }      

  }
);

router.post(
  "/addlease",
  [
    // name must be an isString
    check("propid", "PRoperty Id is required").not().isEmpty(),
  ],
  async function (req, res, next) {
    const error = validationResult(req);
    if (!error.isEmpty()) {
      return res
        .status(400)
        .json({ status: false, data: "null", error: error.array() });
    }
    let obj = { propID: req.body.propid };
    let data_check = await req.DBfind("p_property", obj);

    if (data_check.data.length > 0) {
      let propID = req.body.propid;
      let key = { propID: propID };
      let data = await req.DBCupdate("p_property", key, req.body);
      return res.send(data);
    }
    // else
    // {
    //   req.body.propID = req.body.propid;
    //   let user = await req.DBinsert("p_property", req.body);
    //   return res.send(user);
    // }

  }
);

router.post(
  "/addfeatures",
  [
    // name must be an isString
    check("propid", "PRoperty Id is required").not().isEmpty(),
  ],
  async function (req, res, next) {
    const error = validationResult(req);
    if (!error.isEmpty()) {
      return res
        .status(400)
        .json({ status: false, data: "null", error: error.array() });
    }
    let obj = { propID: req.body.propid };
    let data_check = await req.DBfind("p_property", obj);

    if (data_check.data.length > 0) {
      let propID = req.body.propid;
      let key = { propID: propID };
      let data = await req.DBCupdate("p_property", key, req.body);
      return res.send(data);
    }
    // else
    // {
    //   req.body.propID = req.body.propid;
    //   let user = await req.DBinsert("p_property", req.body);
    //   return res.send(user);
    // }

  }
);

router.post(
  "/addlocation",
  [
    // name must be an isString
    check("propid", "PRoperty Id is required").not().isEmpty(),
  ],
  async function (req, res, next) {
    const error = validationResult(req);
    if (!error.isEmpty()) {
      return res
        .status(400)
        .json({ status: false, data: "null", error: error.array() });
    }
    let obj = { propID: req.body.propid };
    let data_check = await req.DBfind("p_property", obj);

    if (data_check.data.length > 0) {
      let propID = req.body.propid;
      let key = { propID: propID };
      let data = await req.DBCupdate("p_property", key, req.body);
      return res.send(data);
    }
    // else
    // {
    //   req.body.propID = req.body.propid;
    //   let user = await req.DBinsert("p_property", req.body);
    //   return res.send(user);
    // }

  }
);

router.post(
  "/addother",
  [
    // name must be an isString
    check("propid", "Property Id is required").not().isEmpty(),
  ],
  async function (req, res, next) {
    const error = validationResult(req);
    if (!error.isEmpty()) {
      return res
        .status(400)
        .json({ status: false, data: "null", error: error.array() });
    }
    let obj = { propID: req.body.propid };
    let data_check = await req.DBfind("p_property", obj);

    if (data_check.data.length > 0) {
      let propID = req.body.propid;
      let key = { propID: propID };
      let data = await req.DBCupdate("p_property", key, req.body);
      return res.send(data);
    }
    // else
    // {
    //   req.body.propID = req.body.propid;
    //   let user = await req.DBinsert("p_property", req.body);
    //   return res.send(user);
    // }

  }
);

router.post(
  "/get-property",
  async function (req, res, next) {
    let obj = { is_deleted: false };
    // let others = await req.DBfind("p_others", obj);
    // let financial = await req.DBfind("p_financial", obj);
    // let lease = await req.DBfind("p_lease", obj);
    // let features = await req.DBfind("p_features", obj);
    // let locations = await req.DBfind("p_locations", obj);
    let users = await req.DBfind("p_user", obj);
    let data = await req.DBfind("p_property", obj);
    // return res.send(data);
    let result = data.data;
    let img_url = baseImgUrl + "carimg/";
    for (let i = 0; i < result.length; i++) {
      let Result5 = users.data.filter(item => item.id == result[i].user_id);
      // console.log(Result);
      result[i].users_data = Result5[0];
      result[i].imageur = baseImgUrl + result[i].image
    }
    // result[i].cartype_data = Result1[0];
    // result[i].img_url = img_url;
    // data.imageUrl=''
    return res.send(data);

  }
);

router.post(
  "/singleproperty",
  async function (req, res, next) {
    let obj2 = { is_deleted: false, propID: req.body.propID };
    // return res.send(obj2);
    // let others = await req.DBfind("p_others", obj);
    // let financial = await req.DBfind("p_financial", obj);
    // let lease = await req.DBfind("p_lease", obj);
    // let features = await req.DBfind("p_features", obj);
    // let locations = await req.DBfind("p_locations", obj);
    let data = await req.DBfind("p_property", obj2);
    // return res.send(data);
    let result = data.data;
    // return res.send(result);
    data.data[0].img_url = baseImgUrl + result[0].image
    // for (let i = 0; i < result.length; i++) {
    //   let Result = financial.data.filter(item => item.propID == result[i].propID);
    //   let Result1 = lease.data.filter(item => item.propID == result[i].propID);
    //   let Result2 = features.data.filter(item => item.propID == result[i].propID);
    //   let Result3 = locations.data.filter(item => item.propID == result[i].propID);
    //   let Result4 = others.data.filter(item => item.propID == result[i].propID);
    //   // console.log(Result);
    //   result[i].financial_data = Result[0];
    //   result[i].lease_data = Result1[0];
    //   result[i].features_data = Result2[0];
    //   result[i].locations_data = Result3[0];
    //   result[i].others_data = Result4[0];
    //   result[i].imageur = baseImgUrl+result[i].image
    // }
    // result[i].cartype_data = Result1[0];
    // result[i].img_url = img_url;
    // data.imageUrl=''
    return res.send(data);

  }
);

router.post(
  "/delete",
  [check("propID", "Property Id is required").not().isEmpty()],
  async function (req, res, next) {
    const error = validationResult(req);
    if (!error.isEmpty()) {
      return res
        .status(400)
        .json({ status: false, data: "null", error: error.array() });
    }
    let key = { propID: req.body.propID };
    let update = { is_deleted: true };
    let p_progeneral = await req.DBCupdate("p_property", key, update);
    // let p_financial = await req.DBCupdate("p_financial",  key, update);
    // let p_lease = await req.DBCupdate("p_lease",  key, update);
    // let p_features = await req.DBCupdate("p_features",  key, update);
    // let p_locations = await req.DBCupdate("p_locations",  key, update);
    // let p_others = await req.DBCupdate("p_others",  key, update);
    return res.send(p_progeneral);
  }
);

router.post(
  "/match-property",
  [check("propID", "Property Id is required").not().isEmpty()],
  async function (req, res, next) {
    const error = validationResult(req);
    if (!error.isEmpty()) {
      return res
        .status(400)
        .json({ status: false, data: "null", error: error.array() });
    }
    let obj = { propID: req.body.propID,is_deleted:false };
    let findPro = await req.DBfind("p_property", obj);
    let userdata = await req.DBfind("p_user",{is_deleted:false})
    let serachfor = '';
    if (findPro.data[0].goal == 'Find a property for sale') {
      serachfor = 'Find a buyer'
    }
    if (findPro.data[0].goal == 'Find a tenant') {
      serachfor = 'Find a space to lease'
    }
    if (findPro.data[0].goal == 'Find a buyer') {
      serachfor = 'Find a property for sale'
    }
    if (findPro.data[0].goal == 'Find a space to lease') {
      serachfor = 'Find a tenant'
    }

    let propertytype = findPro.data[0].propertytype;
    let subpropertytype = findPro.data[0].subpropertytype.value;

    let obj1 = {
      goal: serachfor,
      propertytype: propertytype,
      is_deleted:false
      // city:findPro.data[0].city
      // subpropertytype:subpropertytype
    }
    console.log(obj1);
    let data = await req.DBfind("p_property", obj1)
    let connection = await req.DBfind('p_connection',{is_deleted:false,type:"property-match"})
    let result = data.data
    let percent = 2;
    // let getConnection = {};
    for (let i = 0; i < result.length; i++) {
      let Result = userdata.data.filter((item)=>item.id == result[i].user_id)
      result[i].userdata = Result[0]
      if (result[i].streetname == findPro.data[0].streetname || result[i].city == findPro.data[0].city) {
        percent = 3;
      }
      if (result[i].streetname == findPro.data[0].streetname && result[i].streetno == findPro.data[0].streetno
      ) {
        percent = 4;
      }
      if (result[i].streetname == findPro.data[0].streetname && result[i].streetno == findPro.data[0].streetno && result[i].state == findPro.data[0].state
      ) {
        percent = 5;
      }
      if (result[i].streetname == findPro.data[0].streetname && result[i].streetno == findPro.data[0].streetno && result[i].state == findPro.data[0].state && result[i].zip == findPro.data[0].zip && result[i].country == findPro.data[0].country
      ) {
        percent = 6;
      }
      if (result[i].streetname == findPro.data[0].streetname && result[i].streetno == findPro.data[0].streetno && result[i].state == findPro.data[0].state && result[i].zip == findPro.data[0].zip && result[i].country == findPro.data[0].country && result[i].region == findPro.data[0].region
      ) {
        percent = 7;
      }

      result[i].percent = percent
      // console.log(result[i].streetname+'ok');
      // console.log(findPro.data[0].goal);
      // if (findPro.data[0].goal == 'Find a property for sale') {
        let getConnection = connection.data.filter((ite)=>(ite.ownuser_id == req.body.user_id || ite.sentuser_id == req.body.user_id) && (ite.sentpropID == result[i].propID || ite.sentpropID == req.body.propID) && (ite.propID == req.body.propID || ite.propID == result[i].propID))
        
        result[i].connectiondt = getConnection[0]
      // }
      // if (findPro.data[0].goal == 'Find a tenant') {
      //   let getConnection = connection.data.filter((ite)=>ite.ownuser_id == req.body.user_id && ite.sentpropID == result[i].propID && ite.propID == req.body.propID)
      //   result[i].connectiondt = getConnection[0]
      // }
      // if (findPro.data[0].goal == 'Find a buyer') {
      //   let getConnection = connection.data.filter((ite)=>ite.sentuser_id == req.body.user_id && ite.sentpropID == req.body.propID && ite.propID == result[i].propID)
      //   console.log(findPro.data[0].goal+'sanu');
      //   result[i].connectiondt = getConnection[0]
      // }
      // if (findPro.data[0].goal == 'Find a space to lease') {
      //   let getConnection = connection.data.filter((ite)=>ite.sentuser_id == req.body.user_id && ite.sentpropID == req.body.propID && ite.propID == result[i].propID)
      //   result[i].connectiondt = getConnection[0]
      // }
      // console.log(getConnection);
      
    }
    return res.send(data);

  }
);

router.post(
  "/match-connections",
  [check("propID", "Property Id is required").not().isEmpty()],
  async function (req, res, next) {
    const error = validationResult(req);
    if (!error.isEmpty()) {
      return res
        .status(400)
        .json({ status: false, data: "null", error: error.array() });
    }
    let obj = { propID: req.body.propID,is_deleted:false };
    let findPro = await req.DBfind("p_property", obj);
    // console.log(findPro);
    let userdata = await req.DBfind("p_user",{is_deleted:false})
    let serachfor = '';
    console.log(findPro.data[0].goal);
    if (findPro.data[0].goal == 'Find a property for sale') {
      serachfor = 'Find a buyer'
    }
    if (findPro.data[0].goal == 'Find a tenant') {
      serachfor = 'Find a space to lease'
    }
    if (findPro.data[0].goal == 'Find a buyer') {
      serachfor = 'Find a property for sale'
    }
    if (findPro.data[0].goal == 'Find a space to lease') {
      serachfor = 'Find a tenant'
    }

    let propertytype = findPro.data[0].propertytype;
    let subpropertytype = findPro.data[0].subpropertytype.value;

    let obj1 = {
      goal: serachfor,
      propertytype: propertytype,
      is_deleted:false
      // city:findPro.data[0].city
      // subpropertytype:subpropertytype
    }
    console.log(obj1);
    let data = await req.DBfind("p_property", obj1)
    let result = data.data
    let percent = 2;
    let userArr=  [];
    for (let i = 0; i < result.length; i++) {
      let Result = userdata.data.filter((item)=>item.id == result[0].user_id)
      // result[0].userdata = Result[0]
      userArr.push(Result[0]);
    }
    console.log(userArr);
    const uniques = {}
    for (const t of userArr) {
      const key = t.email + '$' + t._id  // Or whatever string criteria you want, which can be generified as Object.keys(t).join("$")
      uniques[key] = t                    // Last duplicate wins
    }
    const uniqueThing = Object.values(uniques)

    let connection = await req.DBfind('p_connection',{is_deleted:false})
    console.log(connection.data);
    for (let j = 0; j < uniqueThing.length; j++) {
      // console.log(uniqueThing[j]);
      // if (findPro.data[0].goal == 'Find a property for sale') {
        let getConnection = connection.data.filter((ite)=>(ite.user_id == req.body.user_id || ite.p_user_id == req.body.user_id) && (ite.p_user_id == uniqueThing[j].id || ite.user_id == uniqueThing[j].id))
        // console.log(getConnection);
        uniqueThing[j].connectiondt = getConnection[0]
      // }
      // if (findPro.data[0].goal == 'Find a tenant') {
      //   let getConnection = connection.data.filter((ite)=>ite.user_id == req.body.user_id && ite.p_user_id == uniqueThing[j].id)
      // // console.log(getConnection);
      //   uniqueThing[j].connectiondt = getConnection[0]
      // }
      // if (findPro.data[0].goal == 'Find a buyer') {
      //   let getConnection = connection.data.filter((ite)=>ite.p_user_id == req.body.user_id && ite.user_id == uniqueThing[j].id)
      // // console.log(getConnection);
      //   uniqueThing[j].connectiondt = getConnection[0]
      // }
      // if (findPro.data[0].goal == 'Find a space to lease') {
      //   let getConnection = connection.data.filter((ite)=>ite.p_user_id == req.body.user_id && ite.user_id == uniqueThing[j].id)
      // // console.log(getConnection);
      //   uniqueThing[j].connectiondt = getConnection[0]
      // }
      
    }
    return res.send({
      status:true,
      data:uniqueThing,
      error:null
    });

  }
);

router.post(
  "/request-connection",
  async function (req, res, next) {
      let p_connection = await req.DBinsert("p_connection", req.body);
      return res.send(p_connection);

  }
);

router.post(
  "/match-propertyy",
  [check("propID", "Property Id is required").not().isEmpty()],
  async function (req, res, next) {
    const error = validationResult(req);
    if (!error.isEmpty()) {
      return res
        .status(400)
        .json({ status: false, data: "null", error: error.array() });
    }
    // let obj = { propID:req.body.propID };
    // let findPro = await req.DBfind("p_property", obj);
    let result = await req.db.collection('p_property').aggregate([
      // {
      //   $match: {
      //     propID: "231415922"
      //   }
      // },

      // {
      //   $group: {
      //     _id: { x : "$x" },
      //     y: { $first : "$y" }
      //   }
      // }
      {
        $group: {
          _id: {
            propertytype: "Multi-Family",
            streetname: "N.C. CHOWDHURY ROAD"
          },
          count: {
            $sum: 1
          }
        }
      },
      {
        $addFields: {
          test: {
            $match: {
              propertytype: "Multi-Family",
            }
          }
        }
      },
      {
        $match: {
          count: {
            $gt: 1
          }
        }
      },
      // {
      //   $count: "count"
      // }
    ]).toArray()
    return res.send(result);
  }
)

router.post(
  '/propuser-detail',
  [
    check("propID","Propid is required").not().isEmpty()
  ],
  async function (req,res,next)
  {
    const error = validationResult(req);
    if(!error.isEmpty())
    {
      return res.send({
        status:false,data:null,error:error.array()
      })
    }
    let data = await req.DBfind("p_property",{propID:req.body.propID})

    let userid = data.data[0].user_id;
    console.log(userid);
    let userdata = await req.DBfind("p_user",{id:userid})
    return res.send(userdata);
  }
)

router.post(
  '/connection-status',
  async function (req,res,next)
  {
    const error = validationResult(req);
    if(!error.isEmpty())
    {
      return res.send({
        status:false,data:null,error:error.array()
      })
    }
    let key = { id: Number(req.body.id)}
    let con_status = "confirmed"
    req.body.con_status = con_status
    let userdata = await req.DBCupdate("p_connection",key,req.body)
    return res.send(userdata);
  }
)

router.post(
  "/con-delete",
  [check("id", "Id is required").not().isEmpty()],
  async function (req, res, next) {
    const error = validationResult(req);
    if (!error.isEmpty()) {
      return res
        .status(400)
        .json({ status: false, data: "null", error: error.array() });
    }
    let con_del = await req.DBupdate("category", req.body.id, {
      is_deleted: true,
    });
    return res.send(con_del);
  }
);

router.post(
  "/country",
  async function (req, res, next) {
    let country = Country.getAllCountries()
    return res.send({
      status:true,
      data:country,
      error:null
    });
  }
);

router.post(
  "/state",
  async function (req, res, next) {
    let states = State.getStatesOfCountry('US')
    let city = City.getCitiesOfCountry('US')
    let filterCity = city.filter((ite)=>ite.name==req.body.cityName)

    filterCity.forEach((element,index)=>{
        let stateFilter = states.filter((item)=>item.isoCode == element.stateCode)
        filterCity[index].stateData = stateFilter
        // console.log(stateFilter)
    })
    
    return res.send({
      status:true,
      data:filterCity,
      error:null
    });
  }
);

function search(nameKey, myArray){
  for (var i=0; i < myArray.length; i++) {
      if (myArray[i].name === nameKey) {
          return myArray[i];
      }
  }
}

router.post(
  "/city",
  async function (req, res, next) {
    let arr = [];
    let city = City.getCitiesOfCountry('US')
    const criteria = req.body.searchname;
    let pattern = new RegExp(criteria);
    const result = city.filter(item => item.name.match(pattern));

    return res.send({
      status:true,
      data:result,
      error:null
    });
  }
);

router.post(
  "/county",
  async function (req, res, next) {
    let County = zcta.getCountiesByState(req.body.state);
    return res.send({
      status:true,
      data:County,
      error:null
    });
  }
);

router.post(
  "/zipcodes",
  async function (req, res, next) {
    let obj = zcta.find({state: req.body.stateCode});
    var result = Object.entries(obj);
    let zip = [];
    result.forEach((item,index)=>{
      if(item[index] == req.body.countyName)
      {
        item[1].forEach((ite,idx)=>{
          zip.push(ite)
        })
      }
    })
    return res.send({
      data:zip
    });
  }
);






module.exports = router;