const express = require('express');
const router = express.Router();
const AdminController = require('../controllers/AdminController');

router.post('/login', (req, res) => {
    AdminController.doLogin(req, res);
});

module.exports = router;