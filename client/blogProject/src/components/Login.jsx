import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import { userLogin } from '../api/fetchApi';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useState } from 'react';


function Login() {

     const [user,setUser]=useState({
        username:"",password:""
    })

    console.log(user);
    
    const navigate=useNavigate()

    const formSubmit=()=>{
        const {username,password}=user
        if(!username || !password){
            toast("Invalid input")
        }
        else{
            userLogin(user).then((res)=>{
                console.log(res.data);
                sessionStorage.setItem("token",res.data.token)
                toast("Login successful")
                navigate('/home')
            })
            .catch((err)=>{
                console.log(err);
                toast("Invalid username or password")
                
            })
        }
    }

  return (
    <div className='d-flex justify-content-center align-items-center mt-4'>
            <div className='w-50 border shadow p-3'>
                <FloatingLabel controlId="username" label="Username" className='mt-2'>
                    <Form.Control type="text" placeholder="username" onChange={(e)=>{setUser({...user,username:e.target.value})}}/>
                </FloatingLabel>
            
                <FloatingLabel controlId="password" label="Password" className='mt-2'>
                    <Form.Control type="password" placeholder="Password" onChange={(e)=>{setUser({...user,password:e.target.value})}}/>
                </FloatingLabel>
                <div className='d-flex justify-content-center mt-2' >
                    <button className='btn btn-success' onClick={formSubmit}>SignIn</button>
                </div>
            </div>
        </div>
  )
}

export default Login