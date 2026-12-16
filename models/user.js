import { DataTypes } from "sequelize";
import sequelize from "../database/bd.js";


const User = sequelize.define("User", {

    id: {

        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true

    },

    name: {

        type: DataTypes.STRING(50),
        allowNull: true

    },

    email: {

        type: DataTypes.STRING(50),
        allowNull: true

    },

    pass: {

        type: DataTypes.STRING(255),
        allowNull: true

    }

}, {

    tableName: "users",
    timestamps: false

});


export default User;