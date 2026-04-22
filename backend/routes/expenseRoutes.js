const router = require("express").Router();
const Expense = require("../models/Expense");
const auth = require("../middleware/auth");

// Add expense
router.post("/", auth, async (req, res) => {
  const expense = await Expense.create({
    ...req.body,
    user: req.user.id
  });
  res.json(expense);
});

// Get all expenses
router.get("/", auth, async (req, res) => {
  const expenses = await Expense.find({ user: req.user.id });
  res.json(expenses);
});

module.exports = router;