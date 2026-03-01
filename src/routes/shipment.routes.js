const router = require('express').Router();
const {
  createShipment,
  getAllShipments,
  getShipmentByTracking,
  updateStatus
} = require('../controllers/shipment.controller');

const auth = require('../middleware/auth.middleware');
const role = require('../middleware/role.middleware');

router.post('/', auth, role('admin'), createShipment);
router.get('/', auth, getAllShipments);
router.get('/track/:trackingId', getShipmentByTracking);
router.put('/:id/status', auth, role('admin'), updateStatus);

module.exports = router;