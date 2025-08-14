import React, { useState, useContext } from "react";
import { GlobalContext } from "../context/GlobalState";

const AddTransaction = () => {
  const [text, setText] = useState("");
  const [amount, setAmount] = useState(0);
  const [error, setError] = useState("");
  const { addTransaction, budget, remaining } = useContext(GlobalContext);

  const onSubmit = (e) => {
    e.preventDefault();
    setError("");

    const value = Number(amount);
    if (!text.trim()) {
      setError("Please enter a description.");
      return;
    }
    if (!value || Number.isNaN(value)) {
      setError("Please enter a valid amount (use negative for expenses).");
      return;
    }

    // Block expenses that would exceed the remaining budget (if a budget is set)
    const isExpense = value < 0;
    if (isExpense && (budget || 0) > 0) {
      const needed = Math.abs(value);
      if (needed > remaining) {
        const over = (needed - remaining).toLocaleString(undefined, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        });
        setError(`This expense exceeds your remaining budget by $${over}.`);
        return;
      }
    }

    const newTransaction = {
      id: Math.floor(Math.random() * 100000000),
      text: text.trim(),
      amount: value,
    };

    addTransaction(newTransaction);
    setText("");
    setAmount(0);
  };

  return (
    <>
      <h3>Add new transaction</h3>

      {error && (
        <div
          className="auth-error"
          style={{
            marginBottom: 10,
            maxWidth: 520,
          }}
        >
          {error}
        </div>
      )}

      <form onSubmit={onSubmit}>
        <div className="form-control">
          <label htmlFor="text">Text</label>
          <input
            id="text"
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter text..."
          />
        </div>

        <div className="form-control">
          <label htmlFor="amount">
            Amount <br />
            (negative = expense, positive = income)
          </label>
          <input
            id="amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0"
          />
        </div>

        <button className="btn" type="submit">
          Add transaction
        </button>
      </form>
    </>
  );
};

export default AddTransaction;
