import { useState } from 'react';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import {toast} from 'react-toastify'
import { userRegister } from '../api/fetchApi';
import { useNavigate } from 'react-router-dom';

function Register() {

    const [user,setUser]=useState({
        username:"",email:"",password:""
    })

    console.log(user);
    

    const navigate=useNavigate()

    const formSubmit=()=>{
        const {username,email,password}=user
        if(!username || !email || !password){
            toast("Invalid input")
        }
        else{
            userRegister(user).then((res)=>{
                console.log(res.data);
                toast("User Added")
                navigate('/log')
            })
        }
    }

    return (
        <div className='d-flex justify-content-center align-items-center mt-4'>
            <div className='w-50 border shadow p-3'>
                <FloatingLabel controlId="username" label="Username" className='mt-2'>
                    <Form.Control type="text" placeholder="username" onChange={(e)=>{setUser({...user,username:e.target.value})}}/>
                </FloatingLabel>
                <FloatingLabel controlId="email" label="Email" className='mt-2'>
                    <Form.Control type="email" placeholder="email" onChange={(e)=>{setUser({...user,email:e.target.value})}}/>
                </FloatingLabel>
                <FloatingLabel controlId="password" label="Password" className='mt-2'>
                    <Form.Control type="password" placeholder="Password" onChange={(e)=>{setUser({...user,password:e.target.value})}}/>
                </FloatingLabel>
                <div className='d-flex justify-content-center mt-2' >
                    <button className='btn btn-success' onClick={formSubmit}>SignUp</button>
                </div>
            </div>
        </div>
    )
}

export default Register