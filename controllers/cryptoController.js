const Crypto = require("../models/userModel");

// Simple encryption (Base64)
const encryptText = (text) => {
  return Buffer.from(text).toString("base64");
};

// Decryption
const decryptText = (text) => {
  return Buffer.from(text, "base64").toString("utf-8");
};

// CREATE + ENCRYPT
exports.encryptData = async (req, res) => {
  try {
    const { text } = req.body;

    const encrypted = encryptText(text);

    const newData = new Crypto({
      originalText: text,
      encryptedText: encrypted,
    });

    await newData.save();

    res.status(200).json({
      message: "Encrypted & Saved ",
      encrypted,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DECRYPT
exports.decryptData = async (req, res) => {
  try {
    const { encryptedText } = req.body;

    const decrypted = decryptText(encryptedText);

    res.status(200).json({
      message: "Decrypted Successfully ",
      decrypted,
    });
  } catch (error) {
    res.status(500).json({ message:"can not decrypt the data" });
  }
};

// GET ALL DATA
exports.getAllData = async (req, res) => {
  try {
    const data = await Crypto.find();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message:"can not get data" });
  }
};