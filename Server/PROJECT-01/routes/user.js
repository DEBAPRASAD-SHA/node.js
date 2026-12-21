const express = require("express");

const {handleGetAllUsers, GetUserById} = require("../controllers/user");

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
router.route("/:id")

  .get(getUserById);

  .patch(async (req, res) => {
    try {
      const user = await User.findByIdAndUpdate(
        req.params.id,
        req.body,
        { lastName: "changed" }
      );

      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      return res.json({
        status: "Success",
        updatedUser: user
      });
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  })

  .delete(async (req, res) => {
    try {
      const user = await User.findByIdAndDelete(req.params.id);

      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      return res.json({
        status: "Success",
        message: "User deleted successfully"
      });
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  });

// POST - Create user
router.post("/", async (req, res) => {
  try {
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

    const result = await User.create({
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

  } catch (error) {
    return res.status(500).json({
      error: error.message
    });
  }
});

module.exports = router;
