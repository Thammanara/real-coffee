const createOrder = (req, res) => {

  const order = req.body

  res.json({
    success: true,
    message: 'Order Created Successfully',
    order
  })
}

module.exports = {
  createOrder
}