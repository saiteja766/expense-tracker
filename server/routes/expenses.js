import { Router } from 'express';
import Expense from '../models/expense.js';

const router = Router();

// Accept only the fields we expect
const pick = ({ title, amount, category, date } = {}) => ({ title, amount, category, date });

router.get('/', async (req, res) => {
    res.json(await Expense.find().sort({ date: -1, createdAt: -1 }));
});

router.post('/', async (req, res) => {
    res.status(201).json(await Expense.create(pick(req.body)));
});

router.put('/:id', async (req, res) => {
    const expense = await Expense.findById(req.params.id);
    if (!expense) return res.status(404).json({ message: 'Expense not found' });
    expense.set(pick(req.body));
    res.json(await expense.save());
});

router.delete('/:id', async (req, res) => {
    const expense = await Expense.findByIdAndDelete(req.params.id);
    if (!expense) return res.status(404).json({ message: 'Expense not found' });
    res.status(204).end();
});

export default router;