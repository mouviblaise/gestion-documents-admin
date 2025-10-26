const express = require('express');
const router = express.Router();
const { getUserSettings, updateUserSettings, changePassword} = require('../controllers/settingsController');
const authMiddleware = require('../middlewares/authMiddleware');

router.get('/', authMiddleware, getUserSettings);
router.put('/', authMiddleware, updateUserSettings);
router.put('/password', authMiddleware, changePassword);
module.exports = router;
