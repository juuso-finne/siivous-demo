const express = require('express')
const jobsController = require('../controllers/jobs.controller')
const jobsRouter = express.Router()

jobsRouter.get('/', jobsController.getAll)

module.exports = jobsRouter
