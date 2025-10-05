const express = require('express');
const asyncHandler = require('express-async-handler');
const { validate, protect } = require('../../../../middlewares');

const {
  quizValidator: { createQuizSchema, updateQuizSchema },
} = require('../../../../validators');
const { quizController } = require('../../../../controllers');

const router = express.Router();

router.use(protect);

/**
 * @swagger
 * tags:
 *   - name: Quiz
 *     description: Quiz management
 *
 * components:
 *   securitySchemes:
 *     bearerAuth:
 *       type: http
 *       scheme: bearer
 *       bearerFormat: JWT
 */

/**
 * @swagger
 * /quiz:
 *   post:
 *     tags: [Quiz]
 *     summary: Create a new quiz
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *             properties:
 *               title:
 *                 type: string
 *                 example: JavaScript Basics
 *               description:
 *                 type: string
 *                 example: Learn JavaScript fundamentals
 *               estimatedDuration:
 *                 type: integer
 *                 example: 10
 *               isActive:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       201:
 *         description: Quiz created successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Not authorized
 */
router.post('/', validate(createQuizSchema), asyncHandler(quizController.createQuiz));

/**
 * @swagger
 * /quiz:
 *   get:
 *     tags: [Quiz]
 *     summary: Get all quizzes
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of quizzes
 *       401:
 *         description: Not authorized
 */
router.get('/', asyncHandler(quizController.getQuizzes));

/**
 * @swagger
 * /quiz/{id}:
 *   get:
 *     tags: [Quiz]
 *     summary: Get quiz by ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         example: 507f1f77bcf86cd799439011
 *     responses:
 *       200:
 *         description: Quiz details
 *       401:
 *         description: Not authorized
 *       404:
 *         description: Quiz not found
 */
router.get('/:id', asyncHandler(quizController.getQuizById));

/**
 * @swagger
 * /quiz/{id}:
 *   put:
 *     tags: [Quiz]
 *     summary: Update quiz by ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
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
 *             properties:
 *               title:
 *                 type: string
 *                 example: Updated Quiz Title
 *               description:
 *                 type: string
 *                 example: Updated description
 *               estimatedDuration:
 *                 type: integer
 *                 example: 15
 *               isActive:
 *                 type: boolean
 *                 example: false
 *     responses:
 *       200:
 *         description: Quiz updated successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Not authorized
 *       404:
 *         description: Quiz not found
 */
router.put(
  '/:id',

  validate(updateQuizSchema),
  asyncHandler(quizController.updateQuizById)
);

/**
 * @swagger
 * /quiz/{id}:
 *   delete:
 *     tags: [Quiz]
 *     summary: Delete quiz by ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         example: 507f1f77bcf86cd799439011
 *     responses:
 *       200:
 *         description: Quiz deleted successfully
 *       401:
 *         description: Not authorized
 *       404:
 *         description: Quiz not found
 */
router.delete('/:id', asyncHandler(quizController.deleteQuizById));

module.exports = router;
