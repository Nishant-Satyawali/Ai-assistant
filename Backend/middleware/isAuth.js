// import jwt from "jsonwebtoken"

// const isAuth = async(req,res,next)=>{
//     try {
//         const token = req.cookies.token
//         if(!token) return res.status(400).json({message:"token not found"})

//         const verifyToken = jwt.verify(token, process.env.TOKEN_SCERET)
//         // const verifyToken = jwt.verify(token, process.env.TOKEN_SECRET)

//         req.userId = verifyToken.userId
//         // console.log(req.headers.authorization)
//         next()
//     } catch (error) {
//         console.log(error)
//         return res.status(500).json({message:"is Auth error"})
//     }
// }

// export default isAuth


import jwt from "jsonwebtoken";

const isAuth = (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) return res.status(400).json({ message: "token not found" });

    const decoded = jwt.verify(token, process.env.TOKEN_SCERET); // ✅ fixed env
    req.userId = decoded.userId; // ✅ matches payload

    next();
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "isAuth error" });
  }
};

export default isAuth;
