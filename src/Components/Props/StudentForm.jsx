import React, { useState } from "react";
import Stucard from "../Props/Stucard";
import './student.css'
function StudentForm() {
    const [student, setStudent] = useState({
        name: "",
        dept: "",
        roll: ""
    })

    const [list, setList] = useState([]);

    const handleAdd = () => {
        setList([...list, student]);
        setStudent({ name: "", dept: "", roll: "" });
    }
    return (
        <div>
            <h1>Student Registration Form</h1>
            <div className="reg">
                <input type="text"
                    placeholder="Name"
                    value={student.name}
                    onChange={(e) => setStudent({ ...student, name: e.target.value })} />

                <input type="text"
                    placeholder="Dept"
                    value={student.dept}
                    onChange={(e) => setStudent({ ...student, dept: e.target.value })} />

                <input type="text"
                    placeholder="Roll No"
                    value={student.roll}
                    onChange={(e) => setStudent({ ...student, roll: e.target.value })} />

                <button onClick={handleAdd}> Add</button>
            </div>
        
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {list.map((s, index) => (
          <Stucard
            key={index}
            name={s.name}
            dept={s.dept}
            roll={s.roll}
          />
        ))}
      </div>
        </div>
    )
}

export default StudentForm