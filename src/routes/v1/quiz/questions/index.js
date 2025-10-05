const express = require('express');
const asyncHandler = require('express-async-handler');
const { validate, protect } = require('../../../../middlewares');
const {
  questionValidator: { createQuestionSchema, reorderQuestionsSchema, updateQuestionSchema },
} = require('../../../../validators');
const { questionController } = require('../../../../controllers');

const router = express.Router({ mergeParams: true });

router.use(protect);

/**
 * @swagger
 * tags:
 *   - name: Questions
 *     description: Quiz questions management
 */

/**
 * @swagger
 * /quiz/{quizId}/questions:
 *   post:
 *     tags: [Questions]
 *     summary: Create a new question
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: quizId
 *         required: true
 *         schema:
 *           type: string
 *         example: 507f1f77bcf86cd799439011
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - questionText
 *               - options
 *             properties:
 *               questionText:
 *                 type: string
 *                 example: What is JavaScript?
 *               questionType:
 *                 type: string
 *                 enum: [multiple-choice, true-false, multi-select]
 *                 example: multiple-choice
 *               options:
 *                 type: array
 *                 minItems: 2
 *                 maxItems: 4
 *                 items:
 *                   type: object
 *                   properties:
 *                     text:
 *                       type: string
 *                     isCorrect:
 *                       type: boolean
 *                 example:
 *                   - text: A programming language
 *                     isCorrect: true
 *                   - text: A coffee type
 *                     isCorrect: false
 *               points:
 *                 type: integer
 *                 example: 1
 *               order:
 *                 type: integer
 *                 example: 0
 *               explanation:
 *                 type: string
 *                 example: JavaScript is a programming language
 *     responses:
 *       201:
 *         description: Question created successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Not authorized
 */
router.post('/', validate(createQuestionSchema), asyncHandler(questionController.createQuestion));

/**
 * @swagger
 * /quiz/{quizId}/questions:
 *   get:
 *     tags: [Questions]
 *     summary: Get all questions for a quiz
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: quizId
 *         required: true
 *         schema:
 *           type: string
 *         example: 507f1f77bcf86cd799439011
 *     responses:
 *       200:
 *         description: List of questions
 *       401:
 *         description: Not authorized
 *       404:
 *         description: Quiz not found
 */
router.get('/', asyncHandler(questionController.getQuestionsByQuizId));

/**
 * @swagger
 * /quiz/{quizId}/questions/reorder:
 *   put:
 *     tags: [Questions]
 *     summary: Reorder questions
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: quizId
 *         required: true
 *         schema:
 *           type: string
 *         example: 507f1f77bcf86cd799439011
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - questionsOrder
 *             properties:
 *               questionsOrder:
 *                 type: array
 *                 minItems: 1
 *                 items:
 *                   type: object
 *                   properties:
 *                     questionId:
 *                       type: string
 *                 example:
 *                   - questionId: 507f1f77bcf86cd799439011
 *                   - questionId: 507f1f77bcf86cd799439012
 *     responses:
 *       200:
 *         description: Questions reordered successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Not authorized
 */
router.put(
  '/reorder',
  validate(reorderQuestionsSchema),
  asyncHandler(questionController.reorderQuestions)
);

/**
 * @swagger
 * /quiz/{quizId}/questions/{questionId}:
 *   put:
 *     tags: [Questions]
 *     summary: Update question by ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: quizId
 *         required: true
 *         schema:
 *           type: string
 *         example: 507f1f77bcf86cd799439011
 *       - in: path
 *         name: questionId
 *         required: true
 *         schema:
 *           type: string
 *         example: 507f1f77bcf86cd799439012
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               questionText:
 *                 type: string
 *                 example: Updated question text
 *               questionType:
 *                 type: string
 *                 enum: [multiple-choice, true-false, multi-select]
 *                 example: multiple-choice
 *               options:
 *                 type: array
 *                 minItems: 2
 *                 maxItems: 6
 *                 items:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                     text:
 *                       type: string
 *                     isCorrect:
 *                       type: boolean
 *                 example:
 *                   - text: Updated option 1
 *                     isCorrect: true
 *                   - text: Updated option 2
 *                     isCorrect: false
 *               points:
 *                 type: integer
 *                 example: 5
 *               order:
 *                 type: integer
 *                 example: 1
 *               explanation:
 *                 type: string
 *                 example: Updated explanation
 *     responses:
 *       200:
 *         description: Question updated successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Not authorized
 *       404:
 *         description: Question not found
 */
router.put(
  '/:questionId',
  validate(updateQuestionSchema),
  asyncHandler(questionController.updateQuestionById)
);

/**
 * @swagger
 * /quiz/{quizId}/questions/{questionId}:
 *   delete:
 *     tags: [Questions]
 *     summary: Delete question by ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: quizId
 *         required: true
 *         schema:
 *           type: string
 *         example: 507f1f77bcf86cd799439011
 *       - in: path
 *         name: questionId
 *         required: true
 *         schema:
 *           type: string
 *         example: 507f1f77bcf86cd799439012
 *     responses:
 *       200:
 *         description: Question deleted successfully
 *       401:
 *         description: Not authorized
 *       404:
 *         description: Question not found
 */
router.delete('/:questionId', asyncHandler(questionController.deleteQuestionById));

module.exports = router;
