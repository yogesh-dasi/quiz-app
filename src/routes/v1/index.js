const express = require('express');
const quizRouter = require('./quiz');
const authRouter = require('./auth');

const router = express.Router();

router.use('/auth', authRouter);

router.use('/quiz', quizRouter);

module.exports = router;
