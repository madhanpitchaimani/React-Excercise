import React, { useState } from "react";

function Form() {
    const [data, setData] = useState({
        name: "",
        age: "",
        message: ""

    });

    const [list, setList] = useState([]);
    const [editIndex, setEditIndex] = useState(null);

    const handlesubmit = () => {
        if (editIndex !== null) {
            const updatedList = [...list];
            updatedList[editIndex] = data;
            setList(updatedList);
            setEditIndex(null)
        }
        else {
            setList([...list, data]);
        }
        setData({ name: "", age: "", message: "" });

    }
    const handleEdit = (index) => {
        setData(list[index]);
        setEditIndex(index);
    }
    const handleDelete = (index)=>{
        const updatedList=list.filter((_,i)=> i!== index);
        setList(updatedList);
    }
    

    return (
        <div>
            <h1>Personal Form</h1>

            <div className="Form-input">

                <input
                    type="text"
                    placeholder="Name"
                    value={data.name}
                    onChange={(e) => setData({ ...data, name: e.target.value })}
                />
                <input type="text"
                    placeholder="Age"
                    value={data.age}
                    onChange={(e) => setData({ ...data, age: e.target.value })}
                />

                <textarea
                    placeholder="Type here"
                    value={data.message}
                    onChange={(e) => setData({ ...data, message: e.target.value })}
                ></textarea>

                <button onClick={handlesubmit}>
                    {editIndex !== null ? "Update" : "Add"}
                </button>
                

            </div>
            <ul>
                {list.map((item, index) => (
                    <li key={index}>
                        <div>Name: {item.name}</div>
                        <div>Age: {item.age}</div>
                        <div>Message: {item.message}</div>
                        <button onClick={()=>handleEdit(index)}>Edit</button>
                        <button onClick={()=>handleDelete(index)}>Delete</button>
                        <hr /> {/* Optional line separator */}


                    </li>
                ))}

            </ul>




        </div>
    )
}

export default Form