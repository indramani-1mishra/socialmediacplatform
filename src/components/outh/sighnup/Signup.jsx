import React, { useState } from 'react'
import Forminput from '../../reuseblecomponents/Forminputreuseble/Forminput'
import { datafun1 } from '../../helpercode/forminputcode'
import { handleChange1 } from '../../helpercode/handelchangeinlogin';

import { Link } from 'react-router-dom';
import { URL } from '../../helpercode/baseurl';
import { handlesubmit } from '../../coutomhooks/submitform/submitorlogin';

export default function Signup() {
    const [data1,setData]=useState({
        emailorphone:"",
        password:""
    });
    const [error,setError]=useState({});
    const newurl = `${URL}/user`;
    
  
   const handleChange12 = (e) => handleChange1(e, setData);
   const data = datafun1(data1, handleChange12);
    
   const onsubmithandler= async(e)=>{ await handlesubmit(e,data1,setData,setData,setError,newurl,"Signup successful","/login");}
     

  return (
    <form className='w-[350px] m-auto mt-10 p-5 border-2 border-blue-300 rounded-md shadow-lg' onSubmit={onsubmithandler} >
      <h1 className='text-center uppercase p-2 mt-[2px] bg-blue-100 text-blue-900 mb-[5px] rounded-md font-bold text-2xl'>Signup</h1>
      {
        data.map((item, index) => (
          <Forminput key={index} data={item} error={error[item.name]} />
        ))
      }
     <button className='bg-blue-500 text-white w-full p-2 rounded-md mt-4 hover:bg-blue-600 cursor-pointer'>Signup</button>
         <p className='text-center mt-4'>
          already have an account?  <Link to="/login" className='text-blue-500'>Login</Link>
        </p>

    </form>
  )
}
