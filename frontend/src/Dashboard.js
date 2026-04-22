// import axios from "axios";
// import { useEffect, useState } from "react";


// export default function Dashboard() {
//   const [expenses, setExpenses] = useState([]);
//   const [form, setForm] = useState({ title:"", amount:"", category:"Food", date:"" });

//   const token = localStorage.getItem("token");

//   const fetchExpenses = async () => {
//     const res = await axios.get("http://localhost:5000/api/expense", {
//       headers: { Authorization: token }
//     });
//     setExpenses(res.data);
//   };

//   const addExpense = async () => {
//     await axios.post("http://localhost:5000/api/expense", form, {
//       headers: { Authorization: token }
//     });
//     fetchExpenses();
//   };

//   useEffect(()=>{ fetchExpenses(); },[]);

//   return (
//     <div>
//       <h2>Expense Dashboard</h2>

//       <input placeholder="Title" onChange={e=>setForm({...form,title:e.target.value})}/>
//       <input placeholder="Amount" onChange={e=>setForm({...form,amount:e.target.value})}/>
      
//       <button onClick={addExpense}>Add</button>

//       {expenses.map(e => (
//         <div key={e._id}>
//           {e.title} - ₹{e.amount}
//         </div>
//       ))}
//     </div>
//   );
// }
import axios from "axios";
import { useEffect, useState } from "react";
import "./dashboard.css";

export default function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState("All");

  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "Food",
    date: ""
  });

  const token = localStorage.getItem("token");

  const fetchExpenses = async () => {
    const res = await axios.get("https://expense-backend.onrender.com/api/expense", {
      headers: { Authorization: token }
    });
    setExpenses(res.data);
  };

  const addExpense = async () => {
    await axios.post("http://localhost:5000/api/expense", form, {
      headers: { Authorization: token }
    });
    fetchExpenses();
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  // 🔹 Filter logic
  const filteredExpenses =
    categoryFilter === "All"
      ? expenses
      : expenses.filter(e => e.category === categoryFilter);

  // 🔹 Total
  const total = filteredExpenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="container">
      <h2>Expense Dashboard</h2>

      {/* ADD FORM */}
      <div className="card">
        <h3>Add New Expense</h3>

        <input
          placeholder="Title"
          onChange={e => setForm({ ...form, title: e.target.value })}
        />

        <input
          placeholder="Amount"
          type="number"
          onChange={e => setForm({ ...form, amount: Number(e.target.value) })}
        />

        <select
          onChange={e => setForm({ ...form, category: e.target.value })}
        >
          <option>Food</option>
          <option>Travel</option>
          <option>Bills</option>
        </select>

        <input
          type="date"
          onChange={e => setForm({ ...form, date: e.target.value })}
        />

        <button onClick={addExpense}>Add Expense</button>
      </div>

      {/* FILTER + TOTAL */}
      <div className="filter-bar">
        <select onChange={e => setCategoryFilter(e.target.value)}>
          <option>All</option>
          <option>Food</option>
          <option>Travel</option>
          <option>Bills</option>
        </select>

        <h3>Total: ₹{total}</h3>
      </div>

      {/* EXPENSE LIST */}
      <div className="card">
        <h3>Your Expenses</h3>

        {filteredExpenses.length === 0 ? (
          <p>No expenses found</p>
        ) : (
          filteredExpenses.map(e => (
            <div className="expense-item" key={e._id}>
              <div>
                <b>{e.title}</b>
                <p>{e.category} | {new Date(e.date).toLocaleDateString()}</p>
              </div>
              <div className="amount">₹{e.amount}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}