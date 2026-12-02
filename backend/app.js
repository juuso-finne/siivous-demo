const cors = require('cors')
const express = require('express')

const auth = require('./middleware/auth.js')

const employeesRouter = require('./routes/employees.route.js')
const jobsRouter = require('./routes/jobs.route.js')
const authRouter = require('./routes/auth.route.js')

const acceptedOrigins = [
  `${process.env.FRONTEND_URL}`
]

const app = express()
app.use(express.json())
app.use(cors({origin: acceptedOrigins}))

app.get('/api/health', (req, res) => {
  res.status(200).json({message: 'OK'})
})

app.use('/api/auth/', authRouter)

app.use(auth)

app.use('/api/employees/', employeesRouter)
app.use('/api/jobs/', jobsRouter)


module.exports = app