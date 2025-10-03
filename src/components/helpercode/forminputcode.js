export const datafun = (data1 = {}, handleChange) => {
  return [
    
    {
      type: "text",
      placeholder: "Enter your email or phone",
      classname: "border-2 border-blue-400 p-2 rounded-md w-full ",
      name: "emailorphone",
      value: data1.emailorphone || "",
      onChange: handleChange
    },
    {
      type: "password",
      placeholder: "Enter your password",
      className: "border-none outline-none w-full",
      name: "password",
      value: data1.password || "",
      onChange: handleChange
    },
    
     
  ];
};
export const datafun1 = (data1 = {}, handleChange) => {
  return [
    
    {
      type: "text",
      placeholder: "Enter your email or phone",
      classname: "border-2 border-blue-400 p-2 rounded-md w-full ",
      name: "emailorphone",
      value: data1.emailorphone || "",
      onChange: handleChange
    },
    {
      type: "password",
      placeholder: "Enter your password",
      className: "border-none outline-none w-full",
      name: "password",
      value: data1.password || "",
      onChange: handleChange
    },
    
     
  ];
};