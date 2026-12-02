const pool = require('../db-connection')

const jobsController = {
    getAll: async (req, res) => {
        try {
            const response = await pool.query('SELECT * FROM jobs')
            return res.status(200).json(response.rows)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ message: "Network or server error" })
        }
    },
    getByEmployee: async (req, res) => {
        try {
            const { employee_id } = req.params
            const response = await pool.query(
                'SELECT * FROM jobs WHERE assigned_employee = $1',
                [employee_id]
            )
            return res.status(200).json(response.rows)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ message: "Network or server error" })
        }
    },
    assign: async (req, res) => {
        try {
            const {job_id, employee_id} = req.body
            const response = await pool.query('UPDATE jobs SET assigned_employee = $1 WHERE job_id = $2', [employee_id, job_id])

            return res.status(200).send('OK')
        } catch (error) {
            console.error(error)
            return res.status(500).json({ message: "Network or server error" })
        }
    }
}

module.exports = jobsController
