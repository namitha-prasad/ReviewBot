const express = require('express');
const aiController = require("../controllers/ai.controller");

const router = express.Router();

// Use simple route name: POST /review
router.post("/get-review", aiController.getReview)

module.exports = router;
