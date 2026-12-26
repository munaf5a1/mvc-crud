const express = require('express');

const User = require("../models/userModel");

const bcrypt = require("bcrypt");

const jwt = require('jsonwebtoken');

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const users = await User.find();
        return res.status(200).json({
            success: true,
            users
        });
    } catch (error) {
        console.error("Failed to fetch users:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch users"
        });
    }
});

router.post("/register", async (req, res) => {
    try {
        const userExists = await User.findOne({ email: req.body.email });
        if (userExists) {
            return res.status(409).json({
                success: false,
                message: "User already exists"
            });
        }

        const salt = await bcrypt.genSalt(10);

        const hashpwd = bcrypt.hashSync(req.body.password, salt);

        req.body.password = hashpwd;

        const newUser = await User.create(req.body);
        return res.status(201).json({
            success: true,
            message: "User registered successfully",
            userId: newUser._id
        });
    } catch (error) {
        console.error("User registration failed:", error);
        return res.status(500).json({
            success: false,
            message: "User registration failed"
        });
    }
})

router.post("/login", async (req, res)=>{

    try {
        const user = await User.findOne({email: req.body.email});
        
        if (!user) {
            res.send({
              success: false,
              message: "User does not exist please register"
            })         
        }

        const validpwd = await bcrypt.compare(req.body.password, user.password);

        if(!validpwd){
            res.send({
                success: false,
                message: "Sorry, invalid password entred!"
            })
        }

        const token = jwt.sign({userID : user._id}, process.env.secret_key_jwt, {expiresIn: "1d"});

        res.send({
            success: true,
            message: "You've successfully logged in!",
            token: token,
        })

    } catch (error) {
        console.error(error)
    }
    
})

module.exports = router;