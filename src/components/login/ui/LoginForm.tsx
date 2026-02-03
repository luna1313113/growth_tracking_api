import {useState} from 'react';
import {useNavigate } from 'react-router-dom';

export const LoginForm = () => {
    const navigate = useNavigate();

    const [email,setEmail]= useState('');
    const [password,setPassword]= useState('');
    const onSubmit = (e:React.FormEvent)=>{
        e.preventDefault();
    
    navigate('/dashboard');
    };

    return(
        <form onSubmit = {onSubmit}>
            <input 
            type= "email"
            placeholder ="Email"
            value={email}
            onChange = {(e)=>setEmail(e.target.value)}
            required
            />

            <input 
            type='password'
            placeholder= 'Password'
            value = {password}
            onChange = {(e)=> setPassword(e.target.value)}
            required
            />
            
            <button type = "submit">
                Sign in 

            </button>
        </form>
    );
};