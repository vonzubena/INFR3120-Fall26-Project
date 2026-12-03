// Car model: what a car listing looks like in MongoDB
let mongoose = require('mongoose');

// Schema: each field and its type (same fields as the Sell Your Car form)
let carSchema = new mongoose.Schema({
  make: { type: String, required: true },
  model: { type: String, required: true },
  year: { type: Number, required: true },
  mileage: { type: Number, required: true },
  price: { type: Number, required: true },
  condition: { type: String, required: true },
  location: { type: String, required: true }
});

// Make the Car model (stored in the "cars" collection) and export it
module.exports = mongoose.model('Car', carSchema);