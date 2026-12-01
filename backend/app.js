const express = require('express')
const app = express()

const employeesRouter = require('./routes/employees.route.js')
const jobsRouter = require('./routes/jobs.route.js')


app.get('/api/health', (req, res) => {
  res.send('OK')
})

app.use('/api/employees/', employeesRouter)
app.use('/api/jobs/', jobsRouter)

module.exports = app