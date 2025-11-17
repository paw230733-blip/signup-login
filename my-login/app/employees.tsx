"use client";

import React, { useEffect, useState } from "react";

interface Employee {
  _id: string;
  name: string;
  email: string;
  position: string;
}

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);

  useEffect(() => {
    fetch("/api/employees")
      .then((res) => res.json())
      .then((data) => setEmployees(data))
      .catch((err) => console.error("Error fetching employees:", err));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Employees List</h1>
      <ul className="space-y-2">
        {employees.map((emp) => (
          <li key={emp._id} className="p-4 border rounded-lg shadow">
            <p><strong>Name:</strong> {emp.name}</p>
            <p><strong>Email:</strong> {emp.email}</p>
            <p><strong>Position:</strong> {emp.position}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
