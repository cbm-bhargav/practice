import User from '../models/userModel.js'

export const findAll = async () => {
    const users = await User.findAll({
        attributes: {
            exclude: ['hashed_password']
        }
    });
    return users
}

export const findById = async (userId) => {
    const user = await User.findByPk(userId)
    return user
}

export const findByemail = async (userEmail) => {
    return await User.findOne({
        where: { email: userEmail}
    })
}

export const create = async (userData) => {
    return await User.create(
        {...userData, hashed_password: userData.hashed_password}
    );
}

export const update =  async (userId, userData) => {
    const user = await User.findByPk(userId);
    return await user.update(userData)
}

export const destroy = async (userId) => {
    const user = await User.findByPk(userId);
    return await user.destroy()
}