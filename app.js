import express from "express";
import cookieParser from "cookie-parser";
import router from "./routers/router.js";

const app = express();

app.set("view engine", "ejs");

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());


// =======================
// CACHE
// =======================

app.use(function(req, res, next) {

    console.log("URL:", req.url);
    console.log("JWT:", req.cookies.jwt);

    if (!req.user) {
        res.header(
            "Cache-Control",
            "private, no-cache, no-store, must-revalidate"
        );
    }

    next();
});


// =======================
// ROTAS
// =======================

app.use("/", router);


app.listen(3000, () => {
    console.log(`Server is running on http://localhost:${3000}`);
});