const express = require("express")
const app = express()
const path = require('path');
const userModel = require("./models/user")

// Add this middleware to parse form data
app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

const Port = 3000

app.get("/", (req, res) => {
    res.render('index');
})

app.get("/read", async (req, res) => {
    let allUsers = await userModel.find()
    res.render('read', { users: allUsers });
})

app.post("/create", async (req, res) => {
    let { name, email, image } = req.body

    let createdUser = await userModel.create({
        name,
        email,
        image
    })
    res.redirect("/read")
})

app.get("/edit/:userId", async (req, res) => {
    let editUser = await userModel.findOne({ _id: req.params.userId })
    res.render('edit', { editUser: editUser });
})

app.post("/update/:userId", async (req, res) => {
    let { name, email, image } = req.body
    let updatedUser = await userModel.findOneAndUpdate(
        { _id: req.params.userId },
        { name, email, image },
        { new: true }
    )
    res.redirect('/read');
})


app.get("/delete/:id", async (req, res) => {
    let deleteUser = await userModel.findOneAndDelete({ _id: req.params.id })
    res.redirect("/read");
})


app.listen(Port, () => {
    console.log(`Server is running on Port: ${Port}`);
})
