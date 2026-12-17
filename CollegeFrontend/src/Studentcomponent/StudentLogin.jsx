import React from 'react'
import { useState } from 'react';
import './StudentLogin.css';
import axios from 'axios';
import {useNavigate} from "react-router-dom";
import {Link} from "react-router-dom";
export default function StudentLogin() {

    const [id, setid] = useState("");
    const [password, setpassword] = useState("");
    const navigate = useNavigate();
    const loginhandler = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:8080/api/login', {
                id,
                password
            });
            console.log(response.data);
            const result = await response.data;
            if(result=="Login Successful"){
                alert("Login Successful");
                navigate("/home");
            }else {
                alert(result.message);
            }
        }
        catch (error) {
            console.error('Error logging in student:', error);
            alert('Error logging in student. Please try again.');
        }
    }
  return (
    <form onSubmit={loginhandler}>
      <input type="text" placeholder="ID"  onChange={(e) => setid(e.target.value)} />
      <input type="password" placeholder="Password" onChange={(e) => setpassword(e.target.value)} />
      <button type="submit">Login</button>
        <p>Don't have an Account?</p>
        <Link to="/register" className="sigup-btn">
            Sign Up
        </Link>
    </form>
  )
}
