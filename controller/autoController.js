import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";
import { promisify } from "util";

import User from "../models/user.js";
import conexao from "../database/bd.js";


// =======================
// CADASTRO
// =======================

export const cadastro = async (req, res) => {

    console.log("entrou no registro");

    try {

        const pass = req.body.Senha;
        const user = req.body.User;
        const email = req.body.Email;

        const passHash = await bcryptjs.hash(pass, 8);


        const novoUsuario = await User.create({

            pass: passHash,
            name: user,
            email: email

        });


        // =======================
        // CRIAR JWT
        // =======================

        const token = jwt.sign(
            { id: novoUsuario.id },
            process.env.JWT_SECRETO,
            {
                expiresIn: process.env.JWT_TIEMPO_EXPIRA
            }
        );


        // =======================
        // COOKIE
        // =======================

        const cookie = {

            expires: new Date(
                Date.now() +
                Number(process.env.JWT_COOKIE_EXPIRES) *
                24 *
                60 *
                60 *
                1000
            ),

            httpOnly: true

        };


        res.cookie("jwt", token, cookie);


        // =======================
        // IR PARA HOME
        // =======================

        return res.redirect("/home");


    } catch (error) {

        console.log("Erro no cadastro:", error);

        return res.redirect("/cadastro");

    }

};



// =======================
// LOGIN
// =======================

export const login = async (req, res) => {

    console.log("entrou no login");

    try {

        const pass = req.body.Senha;
        const user = req.body.Email;


        // =======================
        // VERIFICAR CAMPOS
        // =======================

        if (!user || !pass) {

            return res.render("login", {

                alert: true,
                alertTitle: "Advertência",
                alertMenssagem: "Informe usuário e senha.",
                alertIcon: "info",
                showConfirmButton: true,
                timer: false,
                rota: "login"

            });

        }


        // =======================
        // BUSCAR USUÁRIO
        // =======================

        const [results] = await conexao.query(

            "SELECT * FROM users WHERE email = $1",

            {
                bind: [user]
            }

        );


        console.log("USUÁRIO ENCONTRADO:", results);


        // =======================
        // VERIFICAR USUÁRIO E SENHA
        // =======================

        if (

            results.length === 0 ||

            !(await bcryptjs.compare(
                pass,
                results[0].pass
            ))

        ) {

            return res.render("login", {

                alert: true,
                alertTitle: "Advertência",
                alertMenssagem: "Usuário ou senha incorretos.",
                alertIcon: "error",
                showConfirmButton: true,
                timer: false,
                rota: "login"

            });

        }


        // =======================
        // CRIAR JWT
        // =======================

        const id = results[0].id;


        const token = jwt.sign(

            { id: id },

            process.env.JWT_SECRETO,

            {
                expiresIn: process.env.JWT_TIEMPO_EXPIRA
            }

        );


        console.log("JWT criado");


        // =======================
        // COOKIE
        // =======================

        const cookie = {

            expires: new Date(

                Date.now() +

                Number(process.env.JWT_COOKIE_EXPIRES) *
                24 *
                60 *
                60 *
                1000

            ),

            httpOnly: true

        };


        res.cookie("jwt", token, cookie);


        console.log("cookie criado");


        // =======================
        // IR PARA HOME
        // =======================

        return res.redirect("/home");


    } catch (error) {

        console.log("Erro no login:", error);

        return res.redirect("/login");

    }

};



// =======================
// AUTENTICAÇÃO
// =======================

export const isAuthenticated = async (req, res, next) => {

    console.log("verificando autenticação");

    console.log("JWT RECEBIDO:", req.cookies.jwt);


    // =======================
    // VERIFICAR COOKIE
    // =======================

    if (!req.cookies.jwt) {

        console.log("JWT não encontrado");

        return res.redirect("/login");

    }


    try {

        // =======================
        // VERIFICAR JWT
        // =======================

        const decodificado = await promisify(jwt.verify)(

            req.cookies.jwt,

            process.env.JWT_SECRETO

        );


        console.log("JWT válido:", decodificado);


        // =======================
        // BUSCAR USUÁRIO
        // =======================

        const [results] = await conexao.query(

            "SELECT * FROM users WHERE id = $1",

            {
                bind: [decodificado.id]
            }

        );


        console.log("USUÁRIO ENCONTRADO:", results);


        // =======================
        // VERIFICAR USUÁRIO
        // =======================

        if (!results || results.length === 0) {

            console.log("USUÁRIO NÃO ENCONTRADO");

            return res.redirect("/login");

        }


        // =======================
        // SALVAR USUÁRIO
        // =======================

        req.user = results[0];


        console.log("REQ.USER:", req.user);


        return next();


    } catch (error) {

        console.log("Erro na autenticação:", error);

        return res.redirect("/login");

    }

};



// =======================
// LOGOUT
// =======================

export const logout = (req, res) => {

    res.clearCookie("jwt");

    return res.redirect("/inicio");

};