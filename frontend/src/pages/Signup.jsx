import React, { useState } from 'react';
import axios from 'axios' ; 
import {useNavigate } from 'react-router-dom' ; 
import { Link } from 'react-router-dom';

export default function Signup() {
    const navigate = useNavigate();
    const [error,setError] = useState("");
    const [formData , setFormData] = useState({

        firstName : '',
        lastName : '',
        email : '',
        password : ''
    })
    const handleChange = (e)=>{
        setFormData({
            ...formData,
            [e.target.name]:e.target.value

        })
    }
    const handleSumbit = async (e)=>{
      setError("");

        e.preventDefault() ; 
        try {
            const res = await axios.post('https://notes-app-3-backend.onrender.com/api/user/signup',formData);
            if(res.status === 201){
               navigate('/login');
            }
        } catch (error) {
           setError(error.response?.data?.message)
;        }
    }

  return (
    <div className="max-w-md mx-auto mt-16 p-8 bg-white rounded-2xl shadow-xl border border-gray-100">
  <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Sign Up</h2>

  <form onSubmit={handleSumbit} className="flex flex-col gap-5">
    <div>
      <input
        type="text"
        placeholder="first Name"
        name='firstName'
        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
        value={formData.firstName}
        onChange={handleChange}
      />
    </div>

     <div>
      <input
        type="text"
        placeholder="Last Name"
        name='lastName'
        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
        value={formData.lastName}
        onChange={handleChange}
      />
    </div>

    <div>
      <input
        type="email"
        placeholder="Email"
        name='email'
        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
        value={formData.email}
        onChange={handleChange}
      />
    </div>

    <div>
      <input
        type="password"
        name='password'
        placeholder="Password"
        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
        value={formData.password}
        onChange={handleChange}
      />
    </div>

    <button 
      type="submit" 
      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg shadow-md hover:shadow-lg transition-all active:scale-[0.98]"
    >
      Register
    </button>
    {error && <p className="text-red-500 text-sm">{error}</p>}
  </form>

  <p className="mt-6 text-center text-gray-600">
    Already have an account?{' '}
    <Link to="/login" className="text-blue-600 font-medium hover:underline">
      Login
    </Link>
  </p>
</div>
  )
}
