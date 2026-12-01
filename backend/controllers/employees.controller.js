const pool = require ('../db-connection')

const employeesController = {
    getAll: async (req, res) => {
        try {
            const response = await pool.query('SELECT * FROM employees');
            return res.status(200).json(response.rows);
        } catch (error) {
            console.error(error);
            return res.status(500).json({ message: "Network or server error" })
        }
    }
}

module.exports = employeesController