import axios from "axios";
import { toast } from "react-toastify";
import { validateForm } from "../../helpercode/validateform";
export const Submitorlogin =async(url,text,userdetails,path)=>{
try{
    const response = await axios.post(url, userdetails,{
        withCredentials:true,
      });
      if(response.status===200 || response.status===201){
      toast.success(response.data.message?response.data.message:text);
     // window.location.href=path;
      
      }
     
}catch(error){
  console.log("Error in login",error);
  toast.error("Login failed");
}
}

export const handlesubmit = async(e,Data1,setemail,setPassword,Seterros,URL,text,path)=>{
    e.preventDefault();
    const { emailorphone, password } = Data1;
     const error = validateForm(Data1);
    Seterros(error);
    if (Object.keys(error).length > 0) {
    console.log("Validation errors:", error);
    return;
    }
    if (emailorphone && password) {
      await Submitorlogin(URL,text,Data1,path);  
      console.log("Form submitted:", Data1);
        setPassword("");
        setemail("");
    } else {
        console.log("Please fill all the fields");
    }
}