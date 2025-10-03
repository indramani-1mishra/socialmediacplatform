 export const handleChange=(e,setPassword,setEmail)=>{
    const {name,value}= e.target;
    if(name==="password"){
      setPassword(value);
    }
    if(name==="emailorphone"){
      setEmail(value);
    }

  }
   export const handleChange1 = (e,setData) => {
    const { name, value } = e.target;
    console.log(name, value+"from signup");
    setData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
   }