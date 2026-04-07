const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  originalText: String,
  encryptedText: String,
});

module.exports = mongoose.model("Crypto", userSchema);