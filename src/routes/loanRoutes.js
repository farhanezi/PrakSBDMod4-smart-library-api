import express from 'express';
import { LoanController } from '../controllers/loanController.js';

const router = express.Router();

// GET /api/loans/top-borrowers
router.get('/top-borrowers', LoanController.getTopBorrowers);

router.get('/', LoanController.getLoans);
router.post('/', LoanController.createLoan);

export default router;
