const express = require("express");

const {handleGetAllUsers, handleGetUserById, handleUpdateUserById, handleDeleteUserById, handleCreateNewUser} = require("../controllers/user");

const router = express.Router();

// GET - All users
router.route("/") 
.get(handleGetAllUsers).post(handleCreateNewUser);


// GET, PATCH, DELETE - Single user
router
  .route("/:id")
  .get(handleGetUserById);
  .patch(handleUpdateUserById);
  .delete(handleDeleteUserById) 


module.exports = router;
