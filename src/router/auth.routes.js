import { Router } from "express";
import usermodel from "../model/auth.model.js";
import bcrypt from "bcryptjs";
import { generatetokens, verifyaccesstoken,verifyrefreshtoken } from "../utils/auth.js";

const router = Router();

router.post("/register", async (req, res) => {
    const { name, email, password } = req.body;

    const isuserExist = await usermodel.findOne({ email });

    if (isuserExist) {
        return res.status(400).json({
            message: "user already exist",
            errors: {
                path: "email",
                message: "user already exist"
            }
        });
    }

    const user = await usermodel.create({
        name,
        email,
        passwordHash: await bcrypt.hash(password, 10)
    });

    const { accesstoken, refreshtoken } = generatetokens({
        userId: user._id
    });

    res.cookie("refreshToken", refreshtoken, {
        httpOnly: true
    });

    user.refreshtoken = refreshtoken;
    await user.save();

    return res.status(201).json({
        message: "user registered successfully",
        data: {
            user: {
                name: user.name,
                email: user.email
            }
        },
        accesstoken
    });
});

router.get("/me", async (req, res) => {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            message: "token not provided"
        });
    }

    try {
        const decoded = verifyaccesstoken(token);

        const user = await usermodel.findById(decoded.userId);

        if (!user) {
            return res.status(404).json({
                message: "user not found"
            });
        }

        return res.status(200).json({
            message: "user fetched successfully",
            data: {
                user: {
                    name: user.name,
                    email: user.email
                }
            }
        });

    } catch (err) {
        return res.status(401).json({
            message: "unauthorized, invalid or expired token"
        });
    }
});

router.post('/refresh',async (req,res)=>{
    const refreshToken=req.cookies.refreshToken

    if(!refreshTokern){
       return res.status(401).json({
            message:"unauhtorizes refresh token is not found"
        })
    }
     try {
        // 1. Verify refresh token
        const decoded = verifyrefreshtoken(refreshToken);

        // 2. Find user by ID
        const user = await usermodel.findById(decoded.userId);

        // 3. Compare stored token with requested token
        if (!user || user.refreshtoken !== refreshToken) {
            return res.status(401).json({
                message: "Invalid refresh token"
            });
        }
          // 4. Remove old refresh token
        user.refreshtoken = null;

        // 5. Generate new tokens
        const { accesstoken, refreshtoken } = generatetokens({
            userId: user._id
        });

        // 6. Save new refresh token in database
        user.refreshtoken = refreshtoken;
        await user.save();

        // 7. Save new refresh token in cookie
        res.cookie("refreshToken", refreshtoken, {
            httpOnly: true,
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        // 8. Return new access token
        return res.status(200).json({
            message: "Tokens refreshed successfully",
            accesstoken
        });

    } catch (err) {
        return res.status(401).json({
            message: "Invalid or expired refresh token"
        });
    }

});
export default router;