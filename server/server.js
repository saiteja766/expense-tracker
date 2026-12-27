import express from 'express';
import mongoose from 'mongoose';
import expenses from './routes/expenses.js';

const app = express();
app.use(express.json());
app.use('/api/expenses', expenses);

// One place for all errors
app.use((err, req, res, next) => {
    if (err.name === 'ValidationError') {
        return res.status(400).json({ message: Object.values(err.errors).map((e) => e.message).join(', ') });
    }
    if (err.name === 'CastError') return res.status(400).json({ message: 'Invalid id or value' });
    if (err.status === 413) return res.status(413).json({ message: 'request is too large' });
    if (err.status === 400) return res.status(400).json({ message: 'Invalid JSON' });
    console.error(err);
    res.status(500).json({ message: 'Something went wrong' });
});

try {
    await mongoose.connect(process.env.MONGO_URI);
    const port = process.env.PORT || 5000;
    app.listen(port, () => console.log(`Server running on port ${port}`));
} catch (err) {
    console.error('Database connection failed:', err.message);
    process.exit(1);
}