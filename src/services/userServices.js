import { destroy, findAll, findById, update, findByemail, create } from "../repositories/userRepositories.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"

export const hashPassword = async (password) => {
    return await bcrypt.hash(password, Number(process.env.BCRYPT_SALT))
}

export const registerUser = async (userData) => {
    if(!userData) throw new Error("Invalid userData ! Unable to register new user")
    const isExistUser = await findByemail(userData.email)
    if(isExistUser) throw new Error("Invalid Email ! Already registered user")
    const hashedPassword = await hashPassword(userData.password)
    return await create({...userData, hashed_password: hashedPassword})
}

export const loginUser = async (email, password) => {
    const user = await findByemail(email)
    if(!user) throw new Error("Invalid Credentials ! Email not found")
    const verifyUser = await bcrypt.compare(password, user.hashed_password)
    if(!verifyUser) throw new Error("Invalid Credentials ! Wrong password")
    const accessToken = jwt.sign(
        {
            id: user.id,
            role: user.role
        },
        process.env.JWT_ACCESSTOKEN_SECRET,
        {expiresIn: "1h"}
    )
    const refreshToken = jwt.sign(
        {
            id: user.id,
        },
        process.env.JWT_REFRESHTOKEN_SECRET,
        {expiresIn: "7d"}
    )
    return {
        accessToken, 
        refreshToken, 
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role 
        }
    }
}

export const allUser = async () => {
    const users = await findAll()
    if(!users.length) throw new Error("Users not found !")
    return users;
}

export const oneUser = async (id, loginUser) => {
    if(!id) throw new Error("Invalid userId or ID not found")
    if(loginUser.role === "user" && loginUser.id != id) throw new Error("Unauthorized access ! Unable to get user data")
    const user = await findById(id)
    if(!user) throw new Error("User not found !") 
    return user;
}

export const updateUser = async (id,userData) => {
    if(!id || !userData) throw new Error("Invalid userId or userData ! Unable to update user")
    return await update(id, userData)
}

export const deleteUser = async (id, loginUser) => {
    if(!id) throw new Error("Invalid userId ! Unable to delete user")
    if(loginUser.id !== id) throw new Error("Unauthorized access ! Unable to delete another user data")
    return await destroy(id)
}

export const refreshAccessToken = async(token) => {
    if(!token) throw new Error("Unauthorized access ! Invalid refreshToken")
    const decode = jwt.verify(token, process.env.JWT_REFRESHTOKEN_SECRET)
    const user = await findById(decode.id)
    if(!user) throw new Error("Invalid Token ! User not found")
    const accessToken = jwt.sign(
        {
            id: user.id,
            role: user.role
        },
        process.env.JWT_ACCESSTOKEN_SECRET,
        {expiresIn: "1h"}
    )
    const refreshToken = jwt.sign(
        {
            id: user.id,
        },
        process.env.JWT_REFRESHTOKEN_SECRET,
        {expiresIn: "7d"}
    )
    return {
        accessToken, 
        refreshToken, 
    }
}