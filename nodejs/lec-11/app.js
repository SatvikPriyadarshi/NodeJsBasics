const express = require("express");
const app = express();
const UserModel = require('./usermodel'); // Capitalized for a model, as per convention

// Root route
app.get('/', (req, res) => {
    res.send("Welcome to the User Management API");
});

// Create a user
app.get('/create', async (req, res) => {
    try {
        let createdUser = await UserModel.create({
            name: "Harsh",
            email: 'harsh@gmail.com',
            username: "@harsh"
        });
        
        let createdUser2 = await UserModel.create({
            name: "Priya",
            email: 'priya@gmail.com',
            username: "@priya"
        });
        
        res.send([createdUser, createdUser2]); // Sends both created users
    } catch (error) {
        res.status(500).send({ message: "Error creating users", error });
    }
});

// Update a user
app.get('/update', async (req, res) => {
    try {
        let updatedUser = await UserModel.findOneAndUpdate(
            { username: "@harsh" }, // Make sure the username matches one of the created users
            { name: "Satvik" }, // Updating the name
            { new: true } // Returns the updated document
        );
        res.send(updatedUser);
    } catch (error) {
        res.status(500).send({ message: "Error updating user", error });
    }
});

// Read (fetch all users)
app.get("/read", async (req, res) => {
    try {
        let users = await UserModel.find(); // Fetch all users
        res.send(users);
    } catch (error) {
        res.status(500).send({ message: "Error reading users", error });
    }
});

// Delete a user
app.delete('/delete', async (req, res) => {
    try {
        let deletedUser = await UserModel.findOneAndDelete({ username: "@priya" }); // Deleting the user by username
        res.send(deletedUser);
    } catch (error) {
        res.status(500).send({ message: "Error deleting user", error });
    }
});

// Start the server
app.listen(3000, () => {
    console.log("App is listening on port 3000");
});
