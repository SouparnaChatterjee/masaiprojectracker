
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSignup = (e) => {
        e.preventDefault();
        // TODO: add signup logic
        navigate('/');
    }

    return (
        <div>
            <h1>Signup</h1>
            <form onSubmit={handleSignup}>
                <input placeholder='Email' value={email} onChange={e => setEmail(e.target.value)} />
                <input type='password' placeholder='Password' value={password} onChange={e => setPassword(e.target.value)} />
                <button type='submit'>Signup</button>
            </form>
        </div>
    );
}

export default Signup;

