import React, { useContext, useState } from "react";
import { GlobalContext } from "../context/GlobalState";

export const SetBudget = () => {
const { budget, remaining, totals, setBudget } = useContext(GlobalContext);
const [value, setValue] = useState(budget || 0);

const handleSave = (e) => {
    e.preventDefault();
    setBudget(value);
};

  return (
    <div style={{ marginBottom: 24 }}>
      <h3>Budget</h3>
      <div className="inc-exp-container" style={{ marginBottom: 12 }}>
        <div>
          <h4>Limit</h4>
          <p className="money plus">${(budget || 0).toLocaleString(undefined,{minimumFractionDigits:2, maximumFractionDigits:2})}</p>
        </div>
        <div>
          <h4>Spent</h4>
          <p className="money minus">${totals.expense.toLocaleString(undefined,{minimumFractionDigits:2, maximumFractionDigits:2})}</p>
        </div>
        <div>
          <h4>Remaining</h4>
          <p className="money">${remaining.toLocaleString(undefined,{minimumFractionDigits:2, maximumFractionDigits:2})}</p>
        </div>
      </div>

      <form onSubmit={handleSave} className="form-control" style={{ display:"grid", gap:8 }}>
        <label htmlFor="budget">Set/Update budget limit</label>
        <input
          id="budget"
          type="number"
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          placeholder="e.g., 2000"
        />
        <button className="btn" type="submit">Save budget</button>
      </form>
    </div>
  );
};
