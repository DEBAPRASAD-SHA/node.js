
const express = require("express");
const fs = require("fs");

const{connectMongoDb} = require("./views/connection");
const UserRouter = require("./routes/user");
const{logReqRes} = require("./middlewares");

const app = express();
const PORT = 8000;

//connection
connectMongoDb('mongodb://localhost:27017/express-mongoose')

// Middleware
app.use(logReqRes("log.txt"));
app.use(express.urlencoded({ extended: false }));

// Logging middleware
app.use((req, res, next) => {
});

app.use("/user", UserRouter);

// MongoDB Connection and Server Start
mongoose.connect("mongodb://localhost:27017/express-mongoose")
  .then(() => {
    console.log("MongoDB Connected");

    app.listen(PORT, () => {
      console.log(`Server Started at PORT: ${PORT}`);
    });
  })
  .catch(err => {
    console.log("Mongo Error:", err);
  });
