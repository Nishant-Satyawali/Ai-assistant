import bgImg from "../assets/colorful-illustration-robot-with-blue-pink-background_916191-348331.jpg"
import { useState } from 'react'
import { IoEye ,IoEyeOff } from "react-icons/io5";
import { Link ,useNavigate} from 'react-router-dom';
import { UserDataContext } from '../Context/UserContext';
import { useContext } from 'react';
import axios from "axios"

const SignUp = () => {
    const navigate = useNavigate()
    const [hide,setHide] = useState(false)
    const [name,setname] = useState("")
    const [email,setemail] = useState("")
    const [password,setpassword] = useState("")
    const[err,SetErr] = useState("")

    const {url,UserData,setUserdata} = useContext(UserDataContext)
    
    
    const handleSignUp = async(e)=>{
        e.preventDefault()
        try {
            let result = await axios.post(`${url}/api/auth/login`,{
                name,email,password
            },{withCredentials:true,
                headers: {
      "Content-Type": "application/json"
    }
            })
            setUserdata(result.data)
            navigate("/")
            console.log("login succesfull")
        } catch (error) {
            setUserdata(null)
            console.log("Error:", error.response ? error.response.data : error.message);
            SetErr(error.response.data.message)
        }
    } 

  return (
    <div className='w-screen h-screen bg-cover flex overflow-auto items-center justify-center ' style={{backgroundImage:`URL(${bgImg})`}}>
        <form className='w-[90%] h-[600px] max-w-[500px] px-4 py-2 gap-2.5 bg-[#00000096] backdrop-blur-md shadow-lg shadow-black flex flex-col justify-center items-centers ' onSubmit={handleSignUp}>

            <p className='text-white text-3xl text-center mb-3' >Register to <span className='text-blue-900'>Virtual Asisstace</span></p>

            <input onClick={()=>{SetErr("")}} type="text" placeholder='Enter Your Name' className='w-full h-[50px]  py-2  px-3  bg-transparent border-2 rounded-full text-[10px] text-white border-s-white' required onChange={(e)=> setname(e.target.value)} value={name}/>

            <input onClick={()=>{SetErr("")}} type="text" placeholder='Enter Your Email' className='w-full h-[50px] py-2  px-3 bg-transparent border-2 rounded-full text-[10px] text-white border-s-white' required onChange={(e)=> setemail(e.target.value)} value={email}/>

            <div className='w-full h-[50px] p-2 bg-transparent border-2 rounded-full text-[10px] text-white border-s-white relative'>
                <input type={hide?"password":"text"} onClick={()=>{SetErr("")}} placeholder="Enter your password " className='w-full p-2 outline-none bg-transparent  text-[10px] text-white' required onChange={(e)=> setpassword(e.target.value)} value={password}/>
                {hide && <IoEye className="absolute top-[10px] right-[20px] h-[25px] w-[25px] text-white pxrsor-pointer" onClick={()=>setHide(false)} />}
                {!hide && <IoEyeOff className="absolute top-[10px] right-[20px] h-[25px] w-[25px] text-white cursor-pointer" onClick={()=>setHide(true)} />}
            </div>

            {err && <p className='text-red-800'>**{err}</p>}
            <button className='h-[60px] min-w-[150px] max-w-[150px] text-2xl bg-white text-black font-semibold rounded-full  '>
                SignUp
            </button>

            <p className='text-center mt-5 text-[20px] text-white'>New User?? <Link to="/signin" className='text-blue-900 '>SignIn</Link></p>
        </form>
    </div>
  )
}

export default SignUp