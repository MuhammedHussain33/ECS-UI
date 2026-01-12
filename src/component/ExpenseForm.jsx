import { useState } from "react";
import "./form.css";

function App() {
  const [form, setForm] = useState({
    expenseDate: "",
    category: "",
    amount: "",
    description: ""
  });

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    let newErrors = {};

    if (!form.expenseDate) newErrors.expenseDate = "Date is required";
    if (!form.category) newErrors.category = "Category is required";

    if (!form.amount) {
      newErrors.amount = "Amount is required";
    } else if (Number(form.amount) <= 0) {
      newErrors.amount = "Amount must be greater than 0";
    }

    if (!form.description.trim()) {
      newErrors.description = "Description is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submitExpense = async () => {
    setMessage("");

    if (!validate()) return;

    try {
      const res = await fetch("http://localhost:8080/api/claims", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      if (!res.ok) {
        setMessage("❌ Error submitting expense");
      } else {
        setMessage("✅ Expense submitted successfully");
        setForm({
          expenseDate: "",
          category: "",
          amount: "",
          description: ""
        });
      }
    } catch (err) {
      setMessage("❌ Server not reachable");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Expense Claim Form</h2>

        <label>Date</label>
        <input
          type="date"
          name="expenseDate"
          value={form.expenseDate}
          onChange={handleChange}
        />
        {errors.expenseDate && (
          <small className="error">{errors.expenseDate}</small>
        )}

        <label>Category</label>
        <select
          name="category"
          value={form.category}
          onChange={handleChange}
        >
          <option value="">Select Category</option>
          <option>Travel</option>
          <option>Meals</option>
          <option>Office Supplies</option>
          <option>Other</option>
        </select>
        {errors.category && (
          <small className="error">{errors.category}</small>
        )}

        <label>Amount</label>
        <input
          type="number"
          name="amount"
          placeholder="Enter amount"
          value={form.amount}
          onChange={handleChange}
        />
        {errors.amount && <small className="error">{errors.amount}</small>}

        <label>Description</label>
        <textarea
          name="description"
          placeholder="Enter description"
          value={form.description}
          onChange={handleChange}
        />
        {errors.description && (
          <small className="error">{errors.description}</small>
        )}

        <button className="submit-btn" onClick={submitExpense}>
          Submit Expense
        </button>

        {message && <p className="message">{message}</p>}
      </div>
    </div>
  );
}

export default App;
