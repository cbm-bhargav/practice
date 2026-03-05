import express from "express";
import RBACMiddleware from "../../middlewares/RBACMiddleware.js";
import AuthMiddleware from "../../middlewares/authMiddleware.js";
import { refreshToken, deleteUserById, getAllUser, getUserById, loginUserByCredential, logoutUser, registerNewUser, updateUserById } from "./userControllers.js";
import Roles from "../../constants/Roles.js";

const router = express.Router()
router.post('/register', registerNewUser)
router.post('/login', loginUserByCredential)
router.get('/allUsers', AuthMiddleware, RBACMiddleware(Roles.ADMIN), getAllUser)
router.get('/:id', AuthMiddleware, getUserById)
router.patch('/:id', AuthMiddleware, updateUserById)
router.delete('/:id', AuthMiddleware, deleteUserById)
router.post('/logout', AuthMiddleware, logoutUser)
router.post('/refresh', refreshToken)

export default router