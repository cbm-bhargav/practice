import sequelize from "../../config/database.js";
import { DataTypes } from "sequelize";
import Roles from "../../constants/Roles.js";

const User = sequelize.define(
    "User", 
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            allowNull: false,
            primaryKey: true
        },
        name: {
            type: DataTypes.STRING(55),
            allowNull: false
        },
        email: {
            type: DataTypes.STRING(99),
            allowNull: false,
            unique: true
        },
        hashed_password: {
            type: DataTypes.STRING(99),
            allowNull: false
        },
        role: {
            type: DataTypes.ENUM(Roles.ADMIN,Roles.USER),
            defaultValue: Roles.USER
        },
        is_deleted: {
            type: DataTypes.BOOLEAN,
            defaultValue: false
        }
    },
    {
        tableName: "users",
        timestamps: true
    }
)

export default User