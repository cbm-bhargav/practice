import { allUser, deleteUser, loginUser, oneUser, refreshAccessToken, registerUser, updateUser } from "../services/userServices.js"

export const registerNewUser = async (req,res) => {
    try {
        const userData = req.body
        const newUser = await registerUser(userData)
        res.status(200).json({message: "user updated successfully", newUser})
    } catch (error) {
        res.status(500).json({message: error.message})
    }
}

export const loginUserByCredential = async (req,res) => {
    try {
        const {email, password} = req.body
        const data = await loginUser(email, password)
        res.status(200)
        .cookie("Accesstoken", data.accessToken,
            {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                maxAge: 60 * 60 * 1000
            }
        )
        .cookie("Refreshtoken", data.refreshToken,
            {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                maxAge: 7 * 24 * 60 * 60 * 1000
            }
        )
        .json({message: "user login successfully", user: data.user})
    } catch (error) {
        res.status(500).json({message: error.message})
    }
}

export const getAllUser = async (_,res) => {
    try {
        const users = await allUser()
        res.status(200).json(users)
    } catch (error) {
        res.status(500).json({message: error.message})
    }
}

export const getUserById = async (req,res) => {
    try {
        const {id} = req.params
        const loginUser = req.user
        const user = await oneUser(id, loginUser)
        res.status(200).json(user)
    } catch (error) {
        res.status(500).json({message: error.message})
    }
}

export const updateUserById = async (req,res) => {
    try {
        const {id} = req.params
        const userdate = req.body
        const user = await updateUser(id, userdate)
        res.status(200).json({message: "user updated successfully", user})
    } catch (error) {
        res.status(500).json({message: error.message})
    }
}

export const deleteUserById = async (req,res) => {
    try {
        const {id} = req.params
        const loginUser = req.user
        await deleteUser(id, loginUser)
        res.status(200).json({message: "user deleted successfully"})
    } catch (error) {
        res.status(500).json({message: error.message})
    }
}

export const refreshToken = async (req,res) => {
    try {
        const token = req.cookies.Refreshtoken
        const refresh = await refreshAccessToken(token)
        res.status(200)
        .cookie("Accesstoken", refresh.accessToken,
            {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                maxAge: 60 * 60 * 1000
            }
        )
        .cookie("Refreshtoken", refresh.refreshToken,
            {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                maxAge: 7 * 24 * 60 * 60 * 1000
            }
        )
        .json({message: "user re-login successfully"})
    } catch (error) {
        res.status(500).json({message: error.message})
    }
}

export const logoutUser = async (_, res) => {
    try {
        res.status(200)
        .clearCookie("Accesstoken")
        .clearCookie("Refreshtoken")
        .json({message: "user logout successfully"})
    } catch (error) {
        res.status(500).json({message: error.message})
    }
}
