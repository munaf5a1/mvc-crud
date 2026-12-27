const jwt = require('jsonwebtoken');

module.exports = function(req, res , next){
    try {
        const token = req.headers.authorization.split(" ")[1];
        const verifiedTokenUser = jwt.verify(token, process.env.secret_key_jwt);
        req.userId = verifiedTokenUser.userID;
        next();
    } catch (error) {
        res.status(401).send({success: false, message: "Token Invalid"})
    }
}