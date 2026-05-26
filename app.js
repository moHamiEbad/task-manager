const express = require("express");
const app = express();
const PORT = process.env.PORT;

const authRoutes = require("./routes/auth");
const tasksRoutes = require("./routes/tasks");

app.use(express.json());

app.use('/', authRoutes);
app.use('/users', tasksRoutes);

app.get("/health", (req, res) => {
    res.json({
        status: "ok",
        message: "Task manager server is running babyyyyyyyyyyyyyyyyy",
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});