import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config({ path: ".env/.env" });

//conexiao com o pg

const sequelize = new Sequelize(
    process.env.BD_DATABASE,
    process.env.BD_USER,
    process.env.BD_PASS,
    {
        host: process.env.BD_HOST,
        port: 5432,
        dialect: "postgres"
    }
);


// =======================
// TESTE DA CONEXÃO
// =======================

try {

    await sequelize.authenticate();

    console.log("foi");

} catch (error) {

    console.log(error);

}


export default sequelize;