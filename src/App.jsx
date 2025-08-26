import React, { useState } from "react";
import "./App.scss";

const App = () => {
  const [users, setUsers] = useState([]); 
  const [form, setForm] = useState({
    fname: "",
    lname: "",
    age: "",
    job: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.className]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newUser = {
      id: Date.now(),
      ...form,
    };

    setUsers([...users, newUser]);
    setForm({ fname: "", lname: "", age: "", job: "" }); 
  };

  return (
    <section className="section">
      <div className="section-wrapper">
        <div className="register">
          <form onSubmit={handleSubmit}>
            <input required type="text" className="fname" placeholder="first-name" value={form.fname} onChange={handleChange}/>
            <input required type="text" className="lname" placeholder="last-name"value={form.lname} onChange={handleChange}/>
            <input required type="number" className="age" placeholder="age" value={form.age} onChange={handleChange}/>
            <input required type="text" className="job" placeholder="job" value={form.job} onChange={handleChange} />
            <button type="submit">Submit</button>
          </form>
        </div>

        <div className="users-list">
          {users.map((user) => (
            <div key={user.id} className="card">
              <div className="avatar">
                {user.fname[0]}
              </div>
              <h3>{user.fname} {user.lname}</h3>
              <p>Age: {user.age}</p>
              <p>Job: {user.job}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default App;
