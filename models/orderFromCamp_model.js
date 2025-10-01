

const mongoose = require("mongoose");


const orderSchema = new mongoose.Schema({
  numberOrder:{type: Number},
  order: { type: String },
  quantity: { type: String },
  campName: { type: String },
  orderBy: { type: String },
  email: { type: String },
  status: { type: String, default: "قيد الانتظار" },

  quotationRecived: { type: String },
  quotationRequest: { type: String },
  lpoIssued: { type: String },
  lopNo: { type: String },
  lopRecceivedBySupplier: { type: String },
  delievaryDate: { type: String },
  deliveryNote: { type: String },
  invoiceNo: { type: String },
  invoiceDate: { type: String },
  invoiceReceivedYORN: { type: String },
  paymentProcessYORN: { type: String },
  paymentReceivedYORN: { type: String },
  comments: { type: String },
  purchaisingIncharge: { type: String },
  finalStatus: { type: String },


  createdAt: { type: String, default: () => new Date().toISOString() },
});




module.exports = mongoose.model("OrderFromCamp", orderSchema);

