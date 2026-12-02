const express = require('express')
const jobsController = require('../controllers/jobs.controller')
const jobsRouter = express.Router()

jobsRouter.get('/', jobsController.getAll)
jobsRouter.get('/employee/:employee_id', jobsController.getByEmployee)
jobsRouter.patch('/assign', jobsController.assign)
jobsRouter.patch('/status', jobsController.setStatus)

module.exports = jobsRouter
