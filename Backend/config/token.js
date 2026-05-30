import jwt from "jsonwebtoken"

const getToken = async (userID)=>{
    try {
        const Token = await jwt.sign({ userId: userID },process.env.TOKEN_SCERET,{expiresIn:"10D"})
        return Token

    } catch (error) {
        console.log("error is " + `${error.message}`)
    }
}

export default getToken