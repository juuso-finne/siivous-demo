const pool = require('../db-connection')

const jobsController = {
    getAll: async (req, res) => {
        try {
            const response = await pool.query('SELECT * FROM jobs');
            return res.status(200).json(response.rows);
        } catch (error) {
            console.error(error);
            return res.status(500).json({ message: "Network or server error" })
        }
    }
}

module.exports = jobsController
