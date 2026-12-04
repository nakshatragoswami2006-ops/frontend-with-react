import React, { useContext, useState } from 'react';
import UserContext from '../context/UserContext';

function Login() {
    const [username,setusername] = useState("")
    const [password,setpassword] = useState("")
    const handleSubmit = () => {
        // Handle login logic here
    }
    return(
        <div>
            <h2>Login</h2>
            <input type="text"
            value ={username}
            placeholder="Username" />
            <input type="text" placeholder="Password" />
            <button onClick={handleSubmit}>submit</button>
        </div>
    )
}