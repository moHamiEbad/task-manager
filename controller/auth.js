const dbModules = require("./db_modules");
const { getUserID, insertIntoTable } = dbModules;

async function login(req, res) {
    const user = {
        username: req.body.username,
        password: req.body.password,
    }

    getUserID(user)
        .then((id) => {
            res.json({
                status: "ok",
                message: `User ID: ${id}`,
            })
        })
        .catch((err) => {
            console.log(err);
            res.status(404).json({
                status: "error",
                message: err,
            })
        })
}

async function signup(req, res) {
    const user = {
        username: req.body.username,
        email: req.body.email,
        password: req.body.password,
    }

    insertIntoTable("users", user)
        .then(userId => {
            res
                .json({
                    status: "ok",
                    message: `User ID: ${userId}`,
                })
        })
        .catch((err) => {
            console.log(err);
            res.status(404).json({
                status: "error",
                message: err,
            })
        })
}


module.exports = {
    login,
    signup,
};