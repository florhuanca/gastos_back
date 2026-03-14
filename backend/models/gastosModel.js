const mongoose = require('mongoose');  

const gastosSchema = new mongoose.Schema({
  concepto: {
    type: String,
    required: [ true, 'El concepto es obligatorio' ]
  },
  importe: {
    type: Number,
    required: [ true, 'El importe es obligatorio' ]
  },
}, {
  timestamps: true
});

module.exports = mongoose.model('Gasto', gastosSchema);