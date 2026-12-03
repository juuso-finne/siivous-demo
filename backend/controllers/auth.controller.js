const pool = require ('../db-connection')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')

const authController = {
    login: async (req, res) =>{
        console.log(req.origin)
        if (process.env.LOCAL_VERSION === 'true'){
            const returnObject = generateReturnObject("guest")
            return res.status(200).json(returnObject)
        }
        try {
            const {username, password} = req.body
            const result = await pool.query('SELECT hash FROM auth WHERE username = $1', [username])

            if (result.rows.length === 0){
                return res.status(401).json({message: "Wrong username or password"})
            }

            const {hash} = result.rows[0]
            const isValidated = await bcrypt.compare(password, hash)

            if(!isValidated){
                return res.status(401).json({message: "Wrong username or password"})
            }

            const returnObject = generateReturnObject(username)
            return res.status(200).json(returnObject)

        } catch (error) {
            console.error(error)
            return res.status(500).json({ message: "Network or server error" })
        }
    }
}

function generateReturnObject(username){
  const expirationUnixMillis = Date.now() + process.env.TOKEN_VALID_FOR_MINUTES * 60_000
  const token = createToken(username)

  return {
    username,
    token,
    expirationUnixMillis
  }
}

function createToken (username) {
  const lifetime = `${process.env.TOKEN_VALID_FOR_MINUTES}m`
  return jwt.sign(
    { username },
    process.env.JWT_KEY,
    { expiresIn: lifetime }
  )
}

module.exports = authController