const express = require("express");
const fs = require("fs");
const users = require("./MOCK_DATA.json");

const app = express();
const PORT = 8000;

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
     })