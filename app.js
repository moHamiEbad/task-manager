const express = require("express");
const errorHandler = require("./middleware/errorHandler");
const app = express();
const PORT = process.env.PORT;

const authRoutes = require("./routes/auth");
const tasksRoutes = require("./routes/tasks");

app.use(express.json());

app.use('/', authRoutes);
app.use('/users', tasksRoutes);

app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});