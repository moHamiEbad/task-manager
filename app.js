const express = require("express");
const cookieParser = require("cookie-parser");

const errorHandler = require("./middleware/errorHandler");
const requireAuth = require("./middleware/requireAuth");
const pageNotFoundHandler = require("./middleware/pageNotFoundHandler");

const app = express();
const PORT = process.env.PORT;

const authRoutes = require("./routes/auth");
const tasksRoutes = require("./routes/tasks");

app.use(express.json());
app.use(cookieParser());

app.use('/', authRoutes);
app.use("/users", requireAuth, tasksRoutes);

app.use(pageNotFoundHandler);

app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});