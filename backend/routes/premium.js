// const express = require('express');
// const router = express.Router();

// const premiumController = require('../controllers/premiumController');
// const { authenticate } = require('../middleware/auth');

// router.get('/showLeaderboard', authenticate, premiumController.getLeaderboard);

// module.exports = router;

const express = require('express');
const router = express.Router();

const premiumController = require('../controllers/premiumController');
const auth = require('../middleware/auth');

router.get('/showleaderboard', auth.authenticate, premiumController.getLeaderBoard);

module.exports = router;