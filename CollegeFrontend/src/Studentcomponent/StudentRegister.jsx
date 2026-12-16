import React from 'react'
import { useState } from 'react';
import './StudentRegister.css';
import axios from 'axios';
export default function StudentRegister() {
    const [studentid, setStudentid] = useState("");
    const [studentpassword, setStudentpassword] = useState("");
    const [studentdepartment, setStudentdepartment] = useState("");
    const[studentemail,setStudentemail]=useState("");
    const[studentname,setStudentname]=useState("");
    const[studentage,setStudentage]=useState("");

    const registerhandler = async (e) => {

        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:8080/admin/Register', {
                studentid,
                studentname,
                studentage,
                studentpassword,
                studentdepartment,
                studentemail
            });
            console.log(response.data);
            const result = await response.data;
            alert(result.message);
        } catch (error) {
            console.error('Error registering student:', error);
            alert('Error registering student. Please try again.');
        }
    };

    return (
        <form onSubmit={registerhandler}>
            <h1>Student Registration</h1>
            <input className='input-field'
                type="text"
        placeholder="Student ID"
        onChange={(e) => setStudentid(e.target.value)}
      />
      <input className='input-field'
        type="password"
        placeholder="Password"
        onChange={(e) => setStudentpassword(e.target.value)}
      />
      <input className='input-field'
        type="text"
        placeholder="Department"
        onChange={(e) => setStudentdepartment(e.target.value)}
      />
      <button type="submit" onClick={registerhandler}>Register</button>
    </form>
  )
}
