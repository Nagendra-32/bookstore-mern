const Order = require("../models/Order");

const placeOrder = async (req, res) => {
  try {
    const { books, totalAmount } = req.body;

    const order = await Order.create({
      user: req.user._id,
      books,
      totalAmount,
    });

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.user._id,
    }).sort("-createdAt");

    res.json(orders);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  placeOrder,
  getMyOrders,
};