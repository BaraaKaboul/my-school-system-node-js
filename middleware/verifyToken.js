const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
    const authHeader = req.headers['Authorization'] || req.headers['authorization'];

    const token = authHeader.split(' ')[1]; // يعني بعد السبيس الي موجودة بعد Bearer هاتلي التوكين
    const currentUser = jwt.verify(token, process.env.JWT_SECRET_KEY);
    req.currentUser = currentUser;

    next();
}

module.exports = verifyToken