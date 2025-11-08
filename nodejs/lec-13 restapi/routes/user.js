const express = require('express');
const User = require('../models/user'); // Ensure you import the User model
const router = express.Router();

// 1. Handle all CRUD operations with route chaining

router
    .route('/api/users')
    .get(async (req, res) => {
        // Get all users
        try {
            const users = await User.find({});
            res.json(users);
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Failed to fetch users" });
        }
    })
    .post(async (req, res) => {
        // Create a new user
        const { first_name, lastName, email, gender, jobTitle } = req.body;

        // Check if email is missing
        if (!email) {
            return res.status(400).json({ msg: "Email is required" });
        }

        try {
            const newUser = new User({ first_name, lastName, email, gender, jobTitle });
            const result = await newUser.save();
            res.status(201).json({ msg: "User created successfully", user: result });
        } catch (error) {
            console.error(error);
            res.status(500).json({ msg: "Error creating user", error: error.message });
        }
    });

router
    .route('/api/users/:id')
    .get(async (req, res) => {
       
    })
    .patch(async (req, res) => {
        // Update a user by ID
        const { id } = req.params;
        const updateData = req.body;

        try {
            const updatedUser = await User.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });
            if (updatedUser) {
                res.json({ message: "User updated successfully", user: updatedUser });
            } else {
                res.status(404).json({ message: "User not found" });
            }
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Failed to update user", error: error.message });
        }
    })
    .delete(async (req, res) => {
        // Delete a user by ID
        const { id } = req.params;

        try {
            const deletedUser = await User.findByIdAndDelete(id);
            if (deletedUser) {
                res.json({ message: "User deleted successfully" });
            } else {
                res.status(404).json({ message: "User not found" });
            }
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Failed to delete user" });
        }
    });

module.exports = router;
