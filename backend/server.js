const app = require('./app')
const port = process.env.VITE_BACKEND_PORT || 5000


app.listen(port, () => {
  console.log(`Backend running on port ${port}`)
})