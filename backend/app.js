const express = require('express')
const app = express()


app.get('/api/health', (req, res) => {
  res.send('OK')
})

module.exports = app