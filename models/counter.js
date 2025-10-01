const mongoose = require('mongoose');

const counterSchema = new mongoose.Schema({
  name :{type:String},
  number: { type: Number, default: 0 }
});

// منع إعادة تعريف الموديل عند hot-reload أو require متعدد
module.exports =  mongoose.model('Counter', counterSchema);

