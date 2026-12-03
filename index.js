const express = require("express");
const dotenv = require("dotenv");
const bodyParser = require("body-parser");
const cors = require("cors");
var mongoSrivice = require("httpmongodb");
const path = require('path');
const app = express();
dotenv.config();
const PORT = process.env.PORT || 3000;

app.use('/uploads', express.static(path.join(__dirname,'uploads')))

var indexRouter = require("./routes/index");

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors());
app.use(mongoSrivice("Asia/Kolkata", true));
app.use(express.static(path.join(__dirname, "build")));
app.use("/api", indexRouter);
// app.use(function(req, res, next) {
//   res.sendFile(path.join(__dirname, "build", "index.html"));
// });
app.listen(PORT, () => {
  console.log(`Server is running on Port ${PORT}`);
});
