const adminAuth = (req, response, next) => {
    console.log("Admin Auth Middleware Invoked");
    const token = "xyz";
    const isAdminAuthericed = token === "xyz"
    if(isAdminAuthericed){
        console.log("Admin Authenticated");
        next();
    }
    else {
        console.log("Admin Not Authenticated");
        response.status(401).send("Admin Not Authenticated");
    }
};

const userAuth = (req, response, next) => {
    console.log("User Auth Middleware Invoked");
    const token = "user";
    const isUserAuthericed = token === "user";
    if(!isUserAuthericed){
        console.log("User Not Authenticated");
        response.status(401).send("user not authericated");
    }
    else {
        console.log("User Authenticated");
        next();
    }
};

module.exports = {adminAuth , userAuth};
