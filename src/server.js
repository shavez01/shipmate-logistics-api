require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/shipments', require('./routes/shipment.routes'));

app.get('/', (req, res) => {
  res.send("ShipMate Logistics API Running 🚀");
});

app.listen(process.env.PORT, () =>
  console.log(`Server running on port ${process.env.PORT}`)
);