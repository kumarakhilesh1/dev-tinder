const express = require('express');

const app = express();

const {userAuth, adminAuth} = require('./middlewares/auth');

app.use('/users', userAuth, (req, res , next)=> {
    console.log("Users Route Middleware Invoked");
        res.send("Users Route Accessed");
        next();
})

app.use('/users/profile', (req, res) => {
    console.log("User Profile Route Middleware Invoked");
    res.send("User Profile Accessed");
});

app.use("/admin", adminAuth, (req, res, next) => {
    try{
    console.log("admin Route Middleware Invoked");
    res.send("Admin Route Accessed");
    next();
    }
    catch(err){
        console.log("somehting went wrong in admin route");
        res.status(500).send("something went wrong in admin route");
    }
});

app.use("/", (error, req, res, ) => {
    console.log("Global Error Handling Middleware Invoked");
    res.status(500).send("Something went wrong!");
})

app.use("/admin/profile" , (req, res , next) => {
    console.log("Global Middleware Invoked");
    res.status(400).send("admin profile accessed");
})

app.listen(3000, () => {
    console.log('Server is running on port 3000');
})