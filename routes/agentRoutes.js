const express = require('express');
const { handleChat } = require('../controllers/agentController');

const router = express.Router();

router.post('/chat', handleChat);

module.exports = router;
