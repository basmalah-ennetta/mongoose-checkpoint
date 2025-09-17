/** @format */

const express = require("express");
const router = express.Router();
const User = require("../models/user");

// Create and save a user
router.post("/add", async (req, res) => {
  try {
    const { name, age, favoriteFoods } = req.body;
    const newUser = new User(req.body);
    let result = await newUser.save();
    res.send({ user: result, msg: "user added" });
  } catch (err) {
    console.log("user not added", err);
  }
});

// Create Many users
router.post("/addMany", async (req, res) => {
  try {
    const arrayOfPeople = req.body;
    const people = await User.create(arrayOfPeople);
    let result = await people.save();
    res.send({ users: result, msg: "users added" });
  } catch (error) {
    console.log("users not added", error);
  }
});

//get all users
router.get("/", async (req, res) => {
  try {
    let result = await User.find();
    res.send({ users: result, msg: "all users" });
  } catch (error) {
    console.log("error fetching all users");
  }
});

//get user by name
router.get("/:name", async (req, res) => {
  try {
    let result = await User.find(req.params.name);
    res.send({ users: result, msg: "all users" });
  } catch (error) {
    console.log(`error fetching ${req.params.name} user informations`);
  }
});

//get user by food
router.get("/:food", async (req, res) => {
  try {
    let result = await User.find({ favoriteFoods: req.params.food });
    res.send({ users: result, msg: "all users" });
  } catch (error) {
    console.log(`error fetching ${req.params.name} user informations`);
  }
});

// Update user by name
router.put("/:name", async (req, res) => {
  try {
    let result = await User.findOneAndUpdate(req.params.name, req.body);
    res.send({ user: result, msg: "user updated" });
  } catch (error) {
    console.log("user not updated", error);
  }
});

//add hamburger to a chosen user
router.put("/:name", async (req, res) => {
  try {
    let person = await User.findOneAndUpdate(req.params.name, {
      $push: { favoriteFoods: "hamburger" },
    });
    let result = await person.save();
    res.send({ user: result, msg: "user updated" });
  } catch (error) {
    console.log("user not updated", error);
  }
});

//update age to 20 for a chosen user
router.put("/:name", async (req, res) => {
  try {
    let person = await User.findOneAndUpdate(req.params.name, {
      $set: { age: 20 },
    });
    let result = await person.save();
    res.send({ user: result, msg: "user updated" });
  } catch (error) {
    console.log("user not updated", error);
  }
});

// Delete user by name
router.delete("/:id", async (req, res) => {
  try {
    let result = await User.findByIdAndDelete(req.params.id);
    res.send({ user: result, msg: "user deleted" });
  } catch (error) {
    console.log("user not deleted", error);
  }
});

// Delete all users by name mary
router.delete("/", async (req, res) => {
  try {
    let result = await User.deleteMany({ name: "mary" });
    res.send({ users: result, msg: "users deleted" });
  } catch (error) {
    console.log("users not deleted", error);
  }
});

//Find people who like burritos. Sort them by name, limit the results to two documents, and hide their age.
router.get("/:food", async (req, res) => {
    try {
        const data = await Person.find({ favoriteFoods: "burritos" }).sort({ name: 1 }).limit(2).select("-age");
        res.send(data);
    } catch (error) {
        console.log("error fetching users", error);
    }
})

module.exports = router;
