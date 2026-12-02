const pool = require('../db-connection')

const jobsController = {
    getAll: async (req, res) => {
        try {
            const response = await pool.query('SELECT * FROM jobs ORDER BY job_start, job_end')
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
    },
    setStatus: async (req, res) => {
        try {
            const { job_id, job_status } = req.body
            const allowedStatuses = ['pending', 'complete', 'cancelled']

            if (!Number.isInteger(Number(job_id)) || Number(job_id) <= 0) {
                return res.status(400).json({ message: 'Valid job_id is required' })
            }

            if (!allowedStatuses.includes(job_status)) {
                return res.status(400).json({
                    message: 'job_status must be pending, complete, or cancelled'
                })
            }

            const response = await pool.query(
                'UPDATE jobs SET job_status = $1 WHERE job_id = $2 RETURNING *',
                [job_status, Number(job_id)]
            )

            if (response.rowCount === 0) {
                return res.status(404).json({ message: 'Job not found' })
            }

            return res.status(200).json(response.rows[0])
        } catch (error) {
            console.error(error)
            return res.status(500).json({ message: "Network or server error" })
        }
    }
}

module.exports = jobsController
