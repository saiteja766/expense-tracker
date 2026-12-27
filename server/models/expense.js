import mongoose from 'mongoose';

const expenseSchema = new mongoose.Schema(
    {
        title: { type: String, required: [true, 'Title is required'], trim: true, maxlength: 60 },
        amount: { type: Number, required: [true, 'Amount is required'], min: [0.01, 'Amount must be more than 0'] },
        category: { type: String, enum: ['Food', 'Travel', 'Bills', 'Other'], default: 'Other' },
        date: { type: Date, required: [true, 'Date is required'], default: Date.now },
    },
    { timestamps: true }
);

export default mongoose.model('Expense', expenseSchema);