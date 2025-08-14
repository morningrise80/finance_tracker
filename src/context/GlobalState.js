import React, { createContext, useReducer, useMemo  } from 'react';
import AppReducer from './AppReducer';

// Initial state
const initialState = {
transactions: JSON.parse(localStorage.getItem('transactions')) || [],
budget: JSON.parse(localStorage.getItem('budget')) ?? 0
}

// Create context
export const GlobalContext = createContext(initialState);

// Provider component
export const GlobalProvider = ({ children }) => {
  const [state, dispatch] = useReducer(AppReducer, initialState);

// persist to localStorage whenever these change
React.useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(state.transactions));
  }, [state.transactions]);
  React.useEffect(() => {
    localStorage.setItem('budget', JSON.stringify(state.budget));
}, [state.budget]);

  function setBudget(amount) {
    dispatch({ type: 'SET_BUDGET', payload: Number(amount) || 0 });
  }

const totals = useMemo(() => {
    const amounts = state.transactions.map(t => t.amount);
    const income = amounts.filter(a => a > 0).reduce((a,b)=>a+b, 0);
    const expense = Math.abs(amounts.filter(a => a < 0).reduce((a,b)=>a+b, 0));
    return { income, expense };
  }, [state.transactions]);
  const remaining = Math.max(0, (state.budget || 0) - totals.expense);

  // Actions
  function deleteTransaction(id) {
    dispatch({
      type: 'DELETE_TRANSACTION',
      payload: id
    });
  }

  function addTransaction(transaction) {
    dispatch({
      type: 'ADD_TRANSACTION',
      payload: transaction
    });
  }

  return (<GlobalContext.Provider value={{
    transactions: state.transactions,
    deleteTransaction,
    addTransaction,
    budget: state.budget,
    remaining,
    totals,
    setBudget
  }}>
    {children}
  </GlobalContext.Provider>);
}