const pool = require('../config/db')

const getProducts = async (req, res) => {

  try {

    const result = await pool.query(
      'SELECT * FROM products'
    )

    res.json(result.rows)

  } catch (error) {

    console.log(error)

    res.status(500).json({
      message: 'Server Error'
    })

  }
}

module.exports = {
  getProducts
}