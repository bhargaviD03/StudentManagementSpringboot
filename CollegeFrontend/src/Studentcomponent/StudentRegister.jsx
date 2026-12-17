import React from 'react'
import { useState } from 'react';
import './StudentRegister.css';
import axios from 'axios';
import {Link} from 'react-router-dom'
export default function StudentRegister() {
    const [id, setid] = useState("");
    const[name,setname]=useState("");
    const [password, setpassword] = useState("");
    const [department, setdepartment] = useState("");

    const registerhandler = async (e) => {

        e.preventDefault();

        const inputData = {
            id,
            name,
            password,
            department
        };
        try {
            const response = await axios.post('http://localhost:8080/api/register', inputData);
            console.log(response.data);
            const result =await response.data;
            if(result=="Student Registered Successfully"){
                alert("Registration successful");
            } else {
                alert(result.message);
            }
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
        onChange={(e) => setid(e.target.value)}
      />
            <input className='input-field'
                   type="text"
                   placeholder="Name"
                   onChange={(e) => setname(e.target.value)}
            />
      <input className='input-field'
        type="password"
        placeholder="Password"
        onChange={(e) => setpassword(e.target.value)}
      />
      <input className='input-field'
        type="text"
        placeholder="Department"
        onChange={(e) => setdepartment(e.target.value)}
      />
      <button type="submit">Register</button>
            <p>Already have an Account?</p>
            <Link to="/" className="signin-btn">
                Sign In
            </Link>
    </form>
  )
}
