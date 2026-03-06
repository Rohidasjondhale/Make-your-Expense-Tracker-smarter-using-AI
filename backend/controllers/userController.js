const User = require("../models/User");
const bcrypt = require("bcrypt");
const generateToken = require("../utils/generateToken");
const jwt = require('jsonwebtoken');

function generateAccessToken(id, name) {
    return jwt.sign(
        { userId: id, name: name },
        "secretkey"
    );
}

exports.signup = async (req,res)=>{

const {name,email,password} = req.body;

const hashedPassword = await bcrypt.hash(password,10);

const user = await User.create({
name,
email,
password:hashedPassword
});

res.json({message:"User created"});

};


exports.login = async (req, res) => {
    try {

        const { email, password } = req.body;

        const user = await User.findOne({ where: { email } });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const match = await bcrypt.compare(password, user.password);

        if (match) {
            return res.status(200).json({
                message: "Login Successful",
                token: generateAccessToken(user.id)
            });
        } else {
            return res.status(401).json({ message: "Password incorrect" });
        }

    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Login failed" });
    }
};