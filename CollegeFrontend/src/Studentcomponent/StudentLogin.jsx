import React from 'react'
import { useState } from 'react';
import './StudentLogin.css';
import axios from 'axios';
export default function StudentLogin() {

    const [studentid, setStudentid] = useState("");
    const [studentpassword, setStudentpassword] = useState("");
    const loginhandler = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('https://7mbm5127-8080.inc1.devtunnels.ms/admin/login', {
                studentid,
                studentpassword
            });
            console.log(response.data);
            const result = await response.data;
            alert(result.message);
        }
        catch (error) {
            console.error('Error logging in student:', error);
            alert('Error logging in student. Please try again.');
        }
    }
  return (
    <form onSubmit={loginhandler}>
      <input type="text" placeholder="ID"  onChange={(e) => setStudentid(e.target.value)} />
      <input type="password" placeholder="Password" onChange={(e) => setStudentpassword(e.target.value)} />
      <button type="submit">Login</button>
    </form>
  )
}
