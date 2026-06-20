const express = require("express");
const router = express.Router();

const User = require("../models/User");
const auth = require("../middleware/auth");

router.use(auth);

router.post("/", async (req, res) => {

  try {

    const user = await User.create(req.body);

    res.status(201).json(user);

  } catch (err) {

    res.status(500).json(err);

  }
});

router.get("/", async (req, res) => {

  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json(err);
  }
});

router.get("/:id", async (req, res) => {

  try {
    const user = await User.findById(req.params.id);
    res.json(user);
  } catch (err) {
    res.status(500).json(err);
  }
});

router.put("/:id", async (req, res) => {

  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(user);
  } catch (err) {
    res.status(500).json(err);
  }
});

router.delete("/:id", async (req, res) => {

  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({
      message: "User deleted"
    });
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;