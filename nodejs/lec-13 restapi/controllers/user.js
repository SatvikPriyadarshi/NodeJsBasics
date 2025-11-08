const User = require('../models/user');

async function handleGetAllUsers (req,res){
    const allDbUsers = await User.find({}); 
    return res.json(allDbUsers); 
}

async function getUserById(req, res){
     // Get a single user by ID
     const { id } = req.params;
     try {
         const user = await User.findById(id);
         if (user) {
             res.json(user);
         } else {
             res.status(404).json({ message: "User not found" });
         }
     } catch (error) {
         console.error(error);
         res.status(500).json({ message: "Error fetching user by ID" });
     }
}

module.exports = {
    handleGetAllUsers,
    getUserById,
}