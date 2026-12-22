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


     module.exports = { handleGetAllUsers,
        handleGetUserById,
        handleUpdateUserById,
        handleDeleteUserById
      };