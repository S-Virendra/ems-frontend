import React, { useEffect, useState } from "react";

function EmployeeForm({ onAdd, onUpdate, editData }) {
  const [form, setForm] = useState({
    name: "",
    department: "",
    salary: "",
    email: ""
  });

  useEffect(() => {
    if (editData) {
      setForm(editData);
    }
  }, [editData]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editData) onUpdate(editData.id, form);
    else onAdd(form);

    setForm({ name: "", department: "", salary: "", email: "" });
  };

  return (
    <form className="card p-3 mb-4" onSubmit={handleSubmit}>
      <div className="row">
        <div className="col-md-3">
          <input
            name="name"
            className="form-control"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-md-3">
          <input
            name="department"
            className="form-control"
            placeholder="Department"
            value={form.department}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-md-3">
          <input
            name="salary"
            type="number"
            className="form-control"
            placeholder="Salary"
            value={form.salary}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-md-3">
          <input
            name="email"
            type="email"
            className="form-control"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <button className="btn btn-primary mt-3">
        {editData ? "Update Employee" : "Add Employee"}
      </button>
    </form>
  );
}

export default EmployeeForm;


