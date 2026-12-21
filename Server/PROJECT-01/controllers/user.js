const User = require("../modules/user");

async function handleGetAllUsers(req, res) {
    const allDbUsers = await User.find({});
    return res.json(allDbUsers);
} 

    async function handleGetAllUsers(req, res){
        const user = await  USer.findById(req, res);
        if(!user)return res.status(404).json({error: "User not found"});
        return res.json(user);
    }

     module.exports = { handleGetAllUsers,
        GetUserById,
      };