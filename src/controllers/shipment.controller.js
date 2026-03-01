const Shipment = require('../models/shipment.model');

exports.createShipment = async (req, res) => {
  const shipment = await Shipment.create(req.body);
  res.json(shipment);
};

exports.getAllShipments = async (req, res) => {
  const shipments = await Shipment.find();
  res.json(shipments);
};

exports.getShipmentByTracking = async (req, res) => {
  const shipment = await Shipment.findOne({ trackingId: req.params.trackingId });
  if (!shipment) return res.status(404).json({ message: "Not found" });
  res.json(shipment);
};

exports.updateStatus = async (req, res) => {
  const shipment = await Shipment.findById(req.params.id);
  if (!shipment) return res.status(404).json({ message: "Not found" });

  shipment.status = req.body.status;
  shipment.history.push({ status: req.body.status });

  await shipment.save();
  res.json(shipment);
};