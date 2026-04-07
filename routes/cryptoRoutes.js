const express = require("express");
const router = express.Router();
const cryptoController = require("../controllers/cryptoController");

router.post("/encrypt", cryptoController.encryptData);
router.post("/decrypt", cryptoController.decryptData);
router.get("/all", cryptoController.getAllData);

module.exports = router;