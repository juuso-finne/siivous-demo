const express = require('express')
const app = express()

const employeesRouter = require('./routes/employees.route.js')


app.get('/api/health', (req, res) => {
  res.send('OK')
})

app.use('/api/employees/', employeesRouter)

module.exports = app