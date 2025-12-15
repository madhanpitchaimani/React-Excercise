import React, { useState, useEffect } from "react";

function Reservation() {
  const API_URL = "http://localhost:5000/reservations";

  // State
  const [view, setView] = useState([]);
  const [ticket, setTicket] = useState({
    name: "",
    district: "",
    seats: "",
  });
  const [editId, setEditId] = useState(null);

  // Fetch reservations on mount
  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setView(data))
      .catch((err) => console.error(err));
  }, []);

  // Reset form
  const resetAll = () => {
    setTicket({
      name: "",
      district: "",
      seats: "",
    });
    setEditId(null);
  };

  // Add new reservation
  const addData = () => {
    fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(ticket),
    })
      .then((res) => res.json())
      .then((newTicket) => {
        setView([...view, newTicket]);
        resetAll();
      })
      .catch((err) => console.error(err));
  };

  // Update existing reservation
  const updateData = () => {
    fetch(`${API_URL}/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(ticket),
    })
      .then((res) => res.json())
      .then((updatedTicket) => {
        setView(
          view.map((item) =>
            item.id === editId ? updatedTicket : item
          )
        );
        resetAll();
      })
      .catch((err) => console.error(err));
  };

  // Handle edit click
  const handleEdit = (item) => {
    setTicket(item);
    setEditId(item.id);
  };

  // Handle delete click
  const handleDelete = (id) => {
    fetch(`${API_URL}/${id}`, { method: "DELETE" })
      .then(() => {
        setView(view.filter((item) => item.id !== id));
      })
      .catch((err) => console.error(err));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Reservation</h1>

      {/* Form */}
      <input 
        type="text"
        placeholder="Name"
        value={ticket.name}
        onChange={(e) =>
          setTicket({ ...ticket, name: e.target.value })
        }
      />

      <input
        type="text"
        placeholder="District"
        value={ticket.district}
        onChange={(e) =>
          setTicket({ ...ticket, district: e.target.value })
        }
      />

      <input
        type="number"
        placeholder="Seats"
        value={ticket.seats}
        onChange={(e) =>
          setTicket({ ...ticket, seats: e.target.value })
        }
      />
      <button onClick={editId ? updateData : addData}>
        {editId ? "Update" : "Add"}
      </button>

      {/* Display list */}
      <div style={{ marginTop: "20px" }}>
        {view.map((item) => (
          <div
            key={item.id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              marginBottom: "10px",
            }}
          >
            <div>Name: {item.name}</div>
            <div>District: {item.district}</div>
            <div>Seats: {item.seats}</div>
            <button onClick={() => handleEdit(item)}>Edit</button>
            <button onClick={() => handleDelete(item.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Reservation;
