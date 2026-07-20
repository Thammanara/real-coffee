const express = require('express')
const cors = require('cors')
const pool = require('./config/db')

require('dotenv').config()

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Database Connection Test
pool.connect()
  .then(() => {
    console.log('PostgreSQL Connected ✅')
  })
  .catch((err) => {
    console.log('Database Connection Error ❌')
    console.log(err)
  })

// Routes
const productRoutes = require('./routes/productRoutes')
const userRoutes = require('./routes/userRoutes')
const orderRoutes = require('./routes/orderRoutes')

// API Routes
app.use('/api/products', productRoutes)

app.use('/api/users', userRoutes)

app.use('/api/orders', orderRoutes)

// Server Port
const PORT = process.env.PORT || 5000

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})