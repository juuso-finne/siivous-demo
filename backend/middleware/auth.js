const jwt = require('jsonwebtoken')

const auth = (req, res, next) => {

    if (req.method === 'OPTIONS' || process.env.LOCAL_VERSION === 'true'){
        return next()
    }

    if (req.headers.authorization) {
        try {
            const token = req.headers.authorization.split(' ')[1]
            if (token && jwt.verify(token, process.env.JWT_KEY)) {
                return next()
            }
        } catch (error) {
            console.error(error)
            return res.status(500).json({ message: 'Authorization error' })
        }
    }
    return res.status(401).json({ message: 'Unauthorized access' })
}

module.exports = auth