const UserModel = require('../models/user')
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

class AuthController {

    static async login(req, res) {
        try {
            const { email, password } = req.body;

            const user = await UserModel.findOne({ email });
            if (!user) {
                return res.status(401).json({ message: "User not found" })

            }

            const isPasswordValid = await bcrypt.compare(password, user.password);
            if (!isPasswordValid) {
                return res.status(401).json({ message: "Invalid password" });
            }
            const token = jwt.sign(
                {
                    userId: user._id, role: user.role
                },
                "fkjfgfuvgeffvhdfvgdgvuhdhdfkjvhfdohvf",
                { expiresIn: "1h" }
            );

            res.cookie("token", token, {
                httpOnly: true,
                secure: false,
                sameSite: "lax"
            });

            res.status(200).json({
                message: "Login successful",
                token,
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role
                }

            });

        } catch (error) {
            console.log(error);
            res.status(500).send("Server error");
        }
    }

    static register = async (req ,res) => {
        try {
            const { name, email, password } = req.body;

            //validation

            if (!name || !email || !password) {
                return res.status(400).json({
                    message: "All feilds are required"
                });
            }
            // check user already exists
            const userExists = await UserModel.findOne({ email })
            if (userExists) {

                return res.status(400).json({
                    message: "Email are alread exists"
                });
            }
            //password hashing
            const hashedPassword = await bcrypt.hash(password, 10)

            //save user
            const user = new UserModel({
                name,
                email,
                password: hashedPassword
            });

            await user.save();

            //success response
            res.status(201).json({
                message: "Register success",
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email
                }
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Inter server error"
            })
        }
    };
}

module.exports = AuthController;