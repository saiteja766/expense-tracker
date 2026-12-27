import test from 'node:test';
import assert from 'node:assert';
import Expense from '../models/Expense.js';

test('rejects an empty expense', async () => {
    await assert.rejects(new Expense({}).validate(), error => {
        assert.ok(error.errors.title);
        assert.ok(error.errors.amount);
        return true;
    });
});

test('rejects a negative amount', async () => {
    await assert.rejects(new Expense({ title: 'Tea', amount: -5 }).validate(), error => {
        assert.ok(error.errors.amount);
        return true;
    });
});

test('accepts a valid expense', async () => {
    await new Expense({ title: 'Tea', amount: 10 }).validate();
});