const express = require("express");
const fs = require("fs");
const mongoose = require("mongoose");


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
}, {
  timestamps: true,
});

const User = mongoose.model("User", userSchema);

//Middleware - plugin

app.use(express.urlencoded({ extended: false }));

app.use((req, res, next) => {
    fs.appendFile(
        "log.txt",
        `\n${Date.now()}: ${req.method}: ${req.path}\n`,
        (err) => {
            if (err) {
                console.log("Error writing log:", err);
                return next(err);
            }

            next();
        }
    );
});

  //Routes                                                                                                                                                                                                                                                                                                       
    app.get("/users", async (req, res) => { 
      const allDbUsers = await User.find({});
  const html = `                                                                
    <ul>                                                                        
        ${allDbUsers.map((user) => `<li>${user.firstNname} - ${user.email}</li>`).join("")}         
    </ul>                                                                       
    `;                                                                          
  res.send(html);                                                               
});                                                                             

//REST  API                                                                     

    app.get("/api/users", async (req, res) => {  
      const allDbUsers = await User.find({});
      
      res.setHeader("X-myName", "debaprasad"); 
      // Always add X to custom headers                                        
      return res.json(allDbUsers);                                                        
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

app.post("/api/users", async (req, res) => {
    try {
        const body = req.body;

        if (
            !body.first_name ||
            !body.last_name ||
            !body.email ||
            !body.gender ||
            !body.job_title
        ) {
            return res.status(400).json({
                error: "All fields are required"
            });
        }

        const result = await User.create({
            first_name: body.first_name,
            last_name: body.last_name,
            email: body.email,
            gender: body.gender,
            job_title: body.job_title
        });

        

        return res.status(201).json({
            msg: "Success"
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            error: error.message
        });
    }
});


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