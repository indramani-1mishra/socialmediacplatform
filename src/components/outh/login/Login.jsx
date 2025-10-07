import React, { useEffect, useState } from 'react'
import { datafun } from '../../helpercode/forminputcode';
import Usedebounce from '../../coutomhooks/usedebouncehook/Usedebounce';
import Forminput from '../../reuseblecomponents/Forminputreuseble/Forminput';
import { handleChange } from '../../helpercode/handelchangeinlogin';

import { Link } from 'react-router-dom';

import { URL } from '../../helpercode/baseurl';

import { handlesubmit} from '../../coutomhooks/submitform/submitorlogin';

export default  function Login() {
  const [data1, setData] = useState({
    emailorphone: "",
    password: ""
  });

  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});

  // Debounced values
  const debouncedPassword = Usedebounce(password, 100);
  const debouncedEmail = Usedebounce(email, 100);

  useEffect(() => {
    setData({
      emailorphone: debouncedEmail,
      password: debouncedPassword
    });
  }, [debouncedPassword, debouncedEmail]);

  // handleChange function
  const handleChange1 = (e) => handleChange(e, setPassword, setEmail);

  const data = datafun(data1, handleChange1);
  const newurl = `${URL}/login`;
  
  const handleSubmit = async (e)=>{ await handlesubmit(e,data1,setEmail,setPassword,setErrors,newurl,"Login successful","/signup");}

  return (
    <form
      className='w-[400px] m-auto mt-10 p-5 border-2 border-blue-300 rounded-md shadow-lg'
      onSubmit={handleSubmit}
    >
      <h1 className='text-center uppercase p-2 mt-[2px] bg-blue-100 text-blue-900 mb-[5px] rounded-md font-bold text-2xl'>
        Login
      </h1>

      <div>
        {data && data.map((item, ) => (
          <Forminput data={item} key={item.name} error={errors[item.name]}/>
        ))}
      </div>

      <button
        type='submit'
        className='bg-blue-500 text-white w-full p-2 rounded-md mt-4 hover:bg-blue-600 cursor-pointer'
      >
        Submit
      </button>
      <div>
        <p className='text-center mt-4'>
          Don't have an account?<Link to="/signup" className='text-blue-500'>Sign Up</Link>
        </p>

      </div>
    </form>
  );
}
