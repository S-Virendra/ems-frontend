import React, { useEffect, useState } from "react";
import api from "./api";
import EmployeeForm from "./EmployeeForm";
import EmployeeTable from "./EmployeeTable";

function App() {
  const [employees, setEmployees] = useState([]);
  const [editData, setEditData] = useState(null);

  const loadEmployees = async () => {
    const res = await api.get("");
    setEmployees(res.data);
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const addEmployee = async (emp) => {
    await api.post("", emp);
    loadEmployees();
  };

  const updateEmployee = async (id, emp) => {
    await api.put(`/${id}`, emp);
    setEditData(null);
    loadEmployees();
  };

  const deleteEmployee = async (id) => {
    await api.delete(`/${id}`);
    loadEmployees();
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Employee Management System</h2>

      <EmployeeForm
        onAdd={addEmployee}
        onUpdate={updateEmployee}
        editData={editData}
      />

      <EmployeeTable
        employees={employees}
        onEdit={(emp) => setEditData(emp)}
        onDelete={deleteEmployee}
      />
    </div>
  );
}

export default App;



