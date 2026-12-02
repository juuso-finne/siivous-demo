const express = require('express')
const app = express()

const auth = require('./middleware/auth.js')

const employeesRouter = require('./routes/employees.route.js')
const jobsRouter = require('./routes/jobs.route.js')
const authRouter = require('./routes/auth.route.js')

app.use(express.json())

app.get('/api/health', (req, res) => {
  res.status(200).send('OK')
})

app.use('/api/auth/', authRouter)

app.use(auth)

app.use('/api/employees/', employeesRouter)
app.use('/api/jobs/', jobsRouter)


module.exports = app