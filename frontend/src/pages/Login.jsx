import React, { useState } from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';

export default function Login() {
    const [formData,setFormData] = useState({
      email:"",
      password:""
    })
    const navigate = useNavigate();
    const [error,setError] = useState("");
    const handleChange = (e) =>{
      setFormData({
        ...formData,
        [e.target.name]:e.target.value
      })
    };
    const handleSumbit = async (e) =>{
      e.preventDefault() ;
      setError("");
      try {
        const res = await axios.post('https://notes-app-3-backend.onrender.com/api/user/login',formData)
       
        if(res.status === 200){
          localStorage.setItem("token",res.data.token);
          alert("login successfull");
          navigate('/');
          
        }
      } catch (error) {
        console.log(error.response)
        setError( error.response?.data?.message || "something went wrong")
      }
    }
  return (
    <div>
      <div className="max-w-md mx-auto mt-16 p-8 bg-white rounded-2xl shadow-xl border border-gray-100">
  <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">login</h2>

  <form onSubmit={handleSumbit} className="flex flex-col gap-5">
    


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
      login
    </button>
    {error && <p className="text-red-500 text-sm">{error}</p>}
  </form>

  <p className="mt-6 text-center text-gray-600">
     have'nt an account?{' '}
    <Link to="/signup" className="text-blue-600 font-medium hover:underline">
      signup
    </Link>
  </p>
</div>
    </div>
  )
}
