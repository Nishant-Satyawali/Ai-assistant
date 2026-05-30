import User from "../models/User.model.js"
import bcrypt from "bcryptjs"
import getToken from "../config/token.js"

// sign up 
export const signup = async (req,res)=>{
    try {
        const {name,email,password} = req.body
        console.log("Signup body received:", req.body);
        // if(name !== User.name) new console.error("invalid User name");
        const isExist = await User.findOne({email})
        if(isExist) return res.status(400).json({message:"email already exist!!!"})
        if(password.length<6) return res.status(400).json({message:"password must contain 6 letters "})
        
        const hashpassword = await bcrypt.hash(password,10)
        const user = await User.create({
            name,
            password:hashpassword,
            email
        })

        const token = await getToken(user._id)
        res.cookie("token",token,{
            httpOnly:true,
            maxAge:7*24*60*60*1000,
            sameSite:"strict",
            secure:false
        }
        )
        return res.status(201).json(user)
    } catch (error) {
        console.log("issue"+`${error.message}`)
        return res.status(500).json({message:"sign up error..."})
    }
}

// login
export const login = async(req,res)=>{
    try {
        const{email,password} = req.body
        const user = await User.findOne({email})
        if(!user) res.status(400).json({message:"user doesn't exist"})
        const passwordValid= await bcrypt.compare(password,user.password)
        if(!passwordValid) res.status(400).json({message:"Invalid password"})
        
        const token = await getToken(user._id)
    
        res.cookie("token",token,{
            httpOnly:true,
            secure:false,
            maxAge:7*24*60*60*1000,
            sameSite:"strict"
        })
        return res.status(201).json(user)
    } catch (error) {
        console.log("issue"+`${error.message}`)
        return res.status(500).json({message:"login error..."})
    }
}

// logout
export const logout = async(req,res)=>{
//    try {
//      res.clearCookie("token")
//      return res.status(200).json({message:"logout sucessfully!!!"})
//    } catch (error) {
//      console.log("issue"+`${error.message}`)
//         return res.status(500).json({message:"logout error..."})
//    }

try {
    res.clearCookie("token", {
      httpOnly: true, // must match how it was set
      secure: process.env.NODE_ENV === "production", // only over HTTPS in prod
      sameSite: "lax", // must match original
    });
    return res.status(200).json({ message: "Logout successfully!" });
  } catch (error) {
    console.error("Logout issue:", error.message);
    return res.status(500).json({ message: "Logout error..." });
  }
}