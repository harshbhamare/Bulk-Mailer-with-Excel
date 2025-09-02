const express = require("express");
const path = require("path");
const cors = require("cors");

const app = express();

// View Engine (EJS)
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, './views'));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "./public")));
app.use(cors());

// Routes
const homeRouter = require("./routes/homeRouter");
const emailRouter = require("./routes/sendMailRouter");
app.use("/", homeRouter);
app.use("/", emailRouter);

// Start Server
app.listen(3000, () => console.log("Server running at http://localhost:3000"));
