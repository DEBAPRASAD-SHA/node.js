const express = require('express');
const {handleGenerateNewShortURL} = require('../constrollers/url');

const router = express.Router();

router.post('/', handleGenerateNewShortURL);

module.exports = router;



