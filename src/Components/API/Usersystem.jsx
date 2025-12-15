import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Usersystem.css"


function Usersystem() {
  const API_URL = "http://localhost:3000/api/user";

  const [user, setUser] = useState({
    name: "",
    empID: "",
    Role: "",
    CompanyName: ""
  });

  const [list, setList] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const fetchData = async () => {
    try {
      const res = await axios.get(API_URL);
      setList(res.data);
    } catch (error) {
      console.error("Failed to fetch data", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const resetUser = () => {
    setUser({
      name: "",
      empID: "",
      Role: "",
      CompanyName: ""
    });
  };

  const addData = async () => {
    try {
      const res = await axios.post(API_URL, user);
      setList([...list, res.data]);
      resetUser();
    } catch (error) {
      console.error("Failed to create", error);
    }
  };

  const updateData = async () => {
    try {
      const res = await axios.put(`${API_URL}/${editIndex}`, user);

      setList(
        list.map((item) =>
          item._id === editIndex ? res.data : item
        )
      );

      setEditIndex(null);
      resetUser();
    } catch (error) {
      console.error("Failed to update data", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setList((prev) => prev.filter((item) => item._id !== id));
    } catch (error) {
      console.error("❌ Failed to delete user:", error);
    }
  };

  const handleEdit = (item) => {
    setUser(item);
    setEditIndex(item._id);
  };

  return (
    <div>
      <h1>User Management System</h1>

      <div className="data">
        <input
          type="text"
          placeholder="Name"
          value={user.name}
          onChange={(e) => setUser({ ...user, name: e.target.value })}
        />

        <input
          type="number"
          placeholder="empID"
          value={user.empID}
          onChange={(e) => setUser({ ...user, empID: e.target.value })}
        />

        <input
          type="text"
          placeholder="Role"
          value={user.Role}
          onChange={(e) => setUser({ ...user, Role: e.target.value })}
        />

        <input
          type="text"
          placeholder="CompanyName"
          value={user.CompanyName}
          onChange={(e) => setUser({ ...user, CompanyName: e.target.value })}
        />
      </div>

      <button onClick={editIndex ? updateData : addData}>
        {editIndex ? "Update" : "Add"}
      </button>
      <div className="cards-container">
        {list.map((item) => (
          <div className="card" key={item._id}>
            <div>Name: {item.name}</div>
            <div>EmployeeID: {item.empID}</div>
            <div>Role: {item.Role}</div>
            <div>CompanyName: {item.CompanyName}</div>
            <button onClick={() => handleEdit(item)}>Edit</button>
            <button onClick={() => handleDelete(item._id)}>Delete</button>
          </div>
        ))}
      </div>


    </div>
  );
}

export default Usersystem;


