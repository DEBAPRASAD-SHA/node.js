const express = require("express");
const fs = require("fs");
const mongoose = require("mongoose");

const users = require("./MOCK_DATA.json");

const app = express();
const PORT = 8000;

//Connection
mongoose.connect("mongodb://localhost:27017/express-mongoose",)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("Mongo Error", err));

//Schema
const userSchema = new mongoose.Schema({
  first_name: {
    type: String,
    required: true,
  },
  last_name: {
    type: String,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  job_title: {
    type: String,
  },
  gender: {
    type: String,
  },
});

const User = mongoose.model("User", userSchema);

//Middleware - plugin
app.use(express.urlencoded({ extended: false }));
app.use(req, res, next) => {
  fs.appendFile(
    "log.txt",
    `\n${Date.now()}:${req.method}: ${req.path}\n`,
    (err, data) => {next();
    }
  )
};

  //Routes                                                                                                                                                                                                                                                                                                       
    app.get("/users", (req, res) => {                                           
  const html = `                                                                
    <ul>                                                                        
        ${users.map((user) => `<li>${user.first_name} </li>`).join("")}         
    </ul>                                                                       
    `;                                                                          
  res.send(html);                                                               
});                                                                             

//REST  API                                                                     

    app.get("/api/users", (req, res) => {                                                                 
      res.setHeader("X-myName", "debaprasad"); 
      // Always add X to custom headers                                        
      return res.json(users);                                                        
    });                                                                              

    app                                                                              
    .route("/api/users/:id")                                                       
    .get((req, res) => {                                                           
      const id = Number(req.params.id);                                            
      const user = users.find((user) => user.id === id); 
      if(!user) return res.status(404).json({error: "user not found"});                          
      return res.json(user);                                                       
    })                                                              
    
     .patch((req, res) => {   
      // Edit user with id 
      return res.json({status: "Pending"});
     })
     
     .delete((req, res) => {
      // Delete user with id
      return res.json({status: "Pending"});
     });

     app.post("/api/users", (req, res) => {
      const body = req.body;
      if(
        !body.first_name || 
        !body.last_name || 
        !body.email ||
        !body.gender ||
        !body.job_title
      ) {
        return res.status(400).json({error: "All fields are required"});
      }
      users.push({...body, id: users.length + 1});
      fs.writeFile("./MOCK_DATA.jsoin", JSON.stringify(users), (err, data) => {
        return res.status(201).json({status: "Sucess", id:users.length})
      });
    });

    app.listen(PORT, () => console.log(`Serever Started at PORT:${PORT}`));
      
     }