import { useState } from "react";
import "./App.css";

function App() {
  const [form, setForm] = useState({
    expenseDate: "",
    category: "",
    amount: "",
    description: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitExpense = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/claims", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage("❌ Error submitting expense");
      } else {
        setMessage("✅ Expense submitted successfully");
        setForm({ expenseDate: "", category: "", amount: "", description: "" });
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

        <label>Amount</label>
        <input
          type="number"
          name="amount"
          placeholder="Enter amount"
          value={form.amount}
          onChange={handleChange}
        />

        <label>Description</label>
        <textarea
          name="description"
          placeholder="Enter description"
          value={form.description}
          onChange={handleChange}
        />

        <button onClick={submitExpense}>Submit Expense</button>

        {message && <p className="message">{message}</p>}
      </div>
    </div>
  );
}

export default App;
