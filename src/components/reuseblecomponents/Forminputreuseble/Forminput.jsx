import React, { useState } from 'react';
import { IoMdEye } from "react-icons/io";
import { FaEyeSlash } from "react-icons/fa6";

export default function Forminput({ data,error})
 {
  const [showPassword, setShowPassword] = useState(false);
   console.log(data);
  return (
    <>
      {data.type === "password" ? (
        <div className='relative flex items-center border-2 border-blue-400 p-2 rounded-md w-full mt-2'>
          <input
            type={showPassword ? "text" : "password"}
            placeholder={data.placeholder}
            name={data.name}
            value={data.value}
            onChange={data.onChange}
            className={data.className}
          />
          <div
            className='absolute right-2 cursor-pointer text-xl text-gray-600'
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <FaEyeSlash /> : <IoMdEye />}
          </div>
          
        </div>
      ) : (
        <input
          type={data.type}
          placeholder={data.placeholder}
          className={data.classname}
          name={data.name}
          value={data.value}
          onChange={data.onChange}
        />
      )}
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </>
  );
}
