const User = require("../modules/user");

async function handleGetAllUsers(req, res) {
    const allDbUsers = await User.find({});
    return res.json(allDbUsers);
} 

    async function HandleGetUserById(req, res){
        const user = await  USer.findById(req.params.id);
        if(!user)return res.status(404).json({error: "User not found"});
        return res.json(user);
    }

    async function handleUpdateUserById(req, res){
        await User.findIdAndUpdate(req.params.id, {lastName: "Changed"}
            return  res.json({status: "Sucess"});   
    }

    async function handleDeleteUserById(req, res){                     
        await User.findIdAndDelete(req.params.id);
            return  res.json({status: "Sucess"});                      
    }                                                                  

    async function handleCreateNewUser(req, res){
const body = req.body;           
if (                             
  !body.firstName ||             
  !body.lastName ||              
  !body.email ||                 
  !body.gender ||                
  !body.jobTitle                 
) {                              
  return res.status(400).json({  
    error: "All fields are required"
  });                            
}                                
const result = await User.create(
  firstName: body.firstName,
  lastName: body.lastName,  
  email: body.email,        
  gender: body.gender,       
  jobTitle: body.jobTitle    
});                          
return res.status(201).json({    
  msg: "Success",                
  user: result                   
});                              
catch (error) {                  
return res.status(500).json({    
  error: error.message , id: result._id});            
});                              
    }

     module.exports = { handleGetAllUsers,
        handleGetUserById,
        handleUpdateUserById,
        handleDeleteUserById,
        handleCreateNewUser
      };