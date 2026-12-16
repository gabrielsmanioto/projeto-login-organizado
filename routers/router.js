import express from "express";

const router = express.Router();

import * as autocontrole from "../controller/autoController.js";


// =======================
// LOGIN
// =======================

router.get("/login", (req, res) => {
    res.render("login");
});


// =======================
// INICIO
// =======================

router.get("/inicio", (req, res) => {
    res.render("inicio");
});


// =======================
// CADASTRO
// =======================

router.get("/cadastro", (req, res) => {
    res.render("cadastro");
});


// =======================
// HOME
// =======================

router.get(
    "/home",
    autocontrole.isAuthenticated,
    (req, res) => {

        res.render("home", {
            user: req.user
        });

    }
);


// =======================
// AÇÕES
// =======================

router.post("/cadastro", autocontrole.cadastro);

router.post("/login", autocontrole.login);

router.get("/logout", autocontrole.logout);


export default router;