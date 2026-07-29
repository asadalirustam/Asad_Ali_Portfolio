import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import Contact from '../models/Contact.js';
import { sendEmail } from '../utils/sendEmail.js';
import { contactLimiter } from '../middleware/rateLimiter.js';

const router = Router();

// POST /api/contact — Submit contact form
router.post(
  '/',
  contactLimiter,
  [
    body('name')
      .trim()
      .notEmpty().withMessage('Name is required')
      .isLength({ max: 100 }).withMessage('Name must be 100 characters or less')
      .escape(),
    body('email')
      .trim()
      .notEmpty().withMessage('Email is required')
      .isEmail().withMessage('Please provide a valid email')
      .normalizeEmail(),
    body('message')
      .trim()
      .notEmpty().withMessage('Message is required')
      .isLength({ min: 10, max: 5000 }).withMessage('Message must be between 10 and 5000 characters'),
  ],
  async (req, res) => {
    // Check validation results
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: errors.array()[0].msg,
        errors: errors.array(),
      });
    }

    const { name, email, message } = req.body;

    try {
      // Save to database
      const contact = new Contact({ name, email, message });
      await contact.save();

      // Send email notification
      try {
        await sendEmail({ name, email, message });
      } catch (emailError) {
        console.error('Email sending failed:', emailError.message);
        // Don't fail the request if email fails — data is saved
      }

      res.status(201).json({
        message: 'Message sent successfully! I\'ll get back to you soon.',
      });
    } catch (error) {
      console.error('Error saving contact:', error);
      res.status(500).json({ message: 'Failed to send message. Please try again.' });
    }
  }
);

export default router;
