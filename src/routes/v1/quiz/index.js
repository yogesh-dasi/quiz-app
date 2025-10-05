const express = require('express');
const managementRouter = require('./management');
const questionsRouter = require('./questions');
const submissionsRouter = require('./submissions');

const router = express.Router();

router.use('/', managementRouter);

router.use('/:quizId/questions', questionsRouter);

router.use('/:quizId', submissionsRouter);

module.exports = router;
