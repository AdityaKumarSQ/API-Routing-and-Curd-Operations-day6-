const User = require("../model/user.model");

// Create User
const createUser = async (req, res, next) => {
    try {
        const { name, email } = req.body;

        const user = await User.findOne({ email });

        if (user) {
            return res.status(409).json({
                success: false,
                message: "User already exists"
            });
        }

        const newUser = await User.create({ name, email });

        res.status(201).json({
            success: true,
            message: "User Created Successfully",
            data: newUser
        });

    } catch (error) {
        console.log(error);
        next(error);
    }
};


// Get All Users
const getallUser = async (req, res, next) => {
    try {
        const users = await User.find();

        res.status(200).json({
            success: true,
            message: "All users found",
            total: users.length,
            data: users
        });

    } catch (error) {
        console.log(error);
        next(error);
    }
};


// Get Single User
const getUser = async (req, res, next) => {
    try {
        const { id } = req.params;

        const user = await User.findOne({ _id: id });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "User found",
            data: user
        });

    } catch (error) {
        console.log(error);
        next(error);
    }
};


module.exports = {
    createUser,
    getallUser,
    getUser
};