const express = require('express');

const User = require("../models/userModel");

const router = express.Router();

router.get("/", async(req, res)=>{
    try {
        const users = await User.find();
        return res.status(200).json({
            success: true,
            users
        });
    } catch(error) {
        console.error("Failed to fetch users:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch users"
        });
    }
});

router.post("/register", async(req, res)=>{
    try {
        const userExists = await User.findOne({email:req.body.email});
        if(userExists){
            return res.status(409).json({
                success: false,
                message: "User already exists"
            });
        }

        const newUser = await User.create(req.body);
        return res.status(201).json({
            success: true,
            message: "User registered successfully",
            userId: newUser._id
        });
    } catch(error) {
        console.error("User registration failed:", error);
        return res.status(500).json({
            success: false,
            message: "User registration failed"
        });
    }
})

module.exports = router;