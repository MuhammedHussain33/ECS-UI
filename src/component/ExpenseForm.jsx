import { useState } from "react";
import { submitExpense } from "../services/expenseService";
import './form.css';

const ExpenseForm = () => {
  const [form, setForm] = useState({
    expenseDate: "",
    category: "",
    amount: "",
    description: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess("");

    try {
      await submitExpense(form);
      setSuccess("Expense submitted successfully ✅");
      setForm({ expenseDate: "", category: "", amount: "", description: "" });
      setErrors({});
    } catch (err) {
      setErrors(err);
    }
  };

  return (
    <div style={{ width: "400px", margin: "40px auto" }}>
      <h2>Expense Claim</h2>

      <form onSubmit={handleSubmit}>
        <label>Date</label>
        <input type="date" name="expenseDate" value={form.expenseDate} onChange={handleChange} />
        <p style={{ color: "red" }}>{errors.expenseDate}</p>

        <label>Category</label>
        <select name="category" value={form.category} onChange={handleChange}>
          <option value="">Select Category</option>
          <option value="Travel">Travel</option>
          <option value="Meals">Meals</option>
          <option value="Office Supplies">Office Supplies</option>
          <option value="Other">Other</option>
        </select>
        <p style={{ color: "red" }}>{errors.category}</p>

        <label>Amount</label>
        <input type="number" name="amount" value={form.amount} onChange={handleChange} />
        <p style={{ color: "red" }}>{errors.amount}</p>

        <label>Description</label>
        <textarea name="description" value={form.description} onChange={handleChange}></textarea>
        <p style={{ color: "red" }}>{errors.description}</p>

        <button type="submit">Submit</button>
      </form>

      {success && <p style={{ color: "green" }}>{success}</p>}
    </div>
  );
};

export default ExpenseForm;