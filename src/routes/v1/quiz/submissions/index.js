const express = require('express');
const asyncHandler = require('express-async-handler');
const { validate, protect } = require('../../../../middlewares');
const {
  responseValidator: { submitResponseSchema },
} = require('../../../../validators');
const { responseController } = require('../../../../controllers');

const router = express.Router({ mergeParams: true });

router.use(protect);

/**
 * @swagger
 * tags:
 *   - name: Response
 *     description: Quiz response submission
 */

/**
 * @swagger
 * /quiz/{quizId}/response/submit:
 *   post:
 *     tags: [Response]
 *     summary: Submit quiz response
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
 *               - answers
 *             properties:
 *               answers:
 *                 type: array
 *                 minItems: 1
 *                 items:
 *                   type: object
 *                   required:
 *                     - questionId
 *                     - selectedOptions
 *                   properties:
 *                     questionId:
 *                       type: string
 *                       example: 507f1f77bcf86cd799439014
 *                     selectedOptions:
 *                       type: array
 *                       minItems: 1
 *                       items:
 *                         type: string
 *                       example: ["507f1f77bcf86cd799439015"]
 *               timeTaken:
 *                 type: integer
 *                 example: 120
 *     responses:
 *       201:
 *         description: Quiz response submitted successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Not authorized
 *       404:
 *         description: Quiz not found
 */
router.post(
  '/submit',
  validate(submitResponseSchema),
  asyncHandler(responseController.submitQuizResponse)
);

module.exports = router;
