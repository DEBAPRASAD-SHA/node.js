const express = require("express");

const {handleGetAllUsers, handleGetUserById, handleUpdateUserById, handleDeleteUserById, handleCreateNewUser} = require("../controllers/user");

const router = express.Router();

// GET - All users
router.get("/", handleGetAllUsers);
  try {
    const allDbUsers = await User.find({});
    return res.json(allDbUsers);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

// GET, PATCH, DELETE - Single user
router
  .route("/:id")
  .get(handleGetUserById);
  .patch(handleUpdateUserById);
  .delete(handleDeleteUserById) 

// POST - Create user
router.post("/", handleCreateNewUser);

module.exports = router;
