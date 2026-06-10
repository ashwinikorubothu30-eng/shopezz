const express = require('express');
const router = express.Router();
const {
  placeOrder,
  getOrderById,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
  getAllUsers,
  updateUserRole,
  deleteUser,
} = require('../controllers/orderController');
const { protect, admin } = require('../middleware/auth');

router.post('/', protect, placeOrder);
router.get('/myorders', protect, getMyOrders);

router.get('/admin/all', protect, admin, getAllOrders);
router.put('/admin/:id', protect, admin, updateOrderStatus);
router.get('/admin/users', protect, admin, getAllUsers);
router.put('/admin/users/:id', protect, admin, updateUserRole);
router.delete('/admin/users/:id', protect, admin, deleteUser);

router.get('/:id', protect, getOrderById);

module.exports = router;
