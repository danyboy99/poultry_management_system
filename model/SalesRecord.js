const mongoose = require('mongoose');

const salesRecordSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true
  },
  customer: {
    type: String,
    required: true
  },
  egg_size: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  no_of_crate: {
    type: Number,
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  remark: {
    type: String,
    required: true
  },
  staff_name: {
    type: String,
    required: true
  },
  staff_no: {
    type: String,
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('SalesRecord', salesRecordSchema);
