const mongoose = require("mongoose");

const campSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: { type: String, default: null}
});

module.exports = mongoose.model("Camp", campSchema);