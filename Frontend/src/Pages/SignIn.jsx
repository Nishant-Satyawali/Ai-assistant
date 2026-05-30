import bgImg from "../assets/colorful-illustration-robot-with-blue-pink-background_916191-348331.jpg"
import { IoEye ,IoEyeOff } from "react-icons/io5";
import { useState } from 'react';
import { Link ,useNavigate} from 'react-router-dom';
import { UserDataContext } from '../Context/UserContext';
import { useContext } from 'react';
import axios from "axios";
const SignIn = () => {
    const navigate = useNavigate()
    const [hide,setHide] = useState(false)
    const [name,setname] = useState("")
    const [email,setemail] = useState("")
    const [password,setPassword] = useState("")
    const[err,SetErr] =useState("")
    const {url,UserData,setUserdata} = useContext(UserDataContext)
    const handleSignIn = async(e)=>{
      try {
        e.preventDefault()
        const result = await axios.post(`${url}/api/auth/signup`,{
          name,email,password
            },{withCredentials:true,
                headers: {
      "Content-Type": "application/json"
    }
        })
        setUserdata(result.data)
        navigate("/customise")
      } catch (error) {
        console.log("Error:", error.response ? error.response.data : error.message);   
        setUserdata(null)
          SetErr(error.response.data.message)
      }
    }
  return (
    
    <div>
         <div className='w-screen h-screen bg-cover flex overflow-auto items-center justify-center ' style={{backgroundImage:`URL(${bgImg})`}}>
            <form className='w-[90%] h-[600px] max-w-[500px] px-4 py-2 gap-2.5 bg-[#00000096] backdrop-blur-md shadow-lg shadow-black flex flex-col justify-center items-centers ' onSubmit={handleSignIn}>
                <p className='text-white text-3xl text-center mb-3' >SignIn to <span className='text-blue-900'>Virtual Asisstace</span></p>

                 <input type="text" placeholder='Enter Your Name' className='w-full h-[50px]  py-2  px-3  bg-transparent border-2 rounded-full text-[10px] text-white border-s-white'onChange={(e)=>setname(e.target.value)} value={name}/>

                 <input type="text" placeholder='Enter Your Email' className='w-full h-[50px]  py-2  px-3  bg-transparent border-2 rounded-full text-[10px] text-white border-s-white'onChange={(e)=>setemail(e.target.value)} value={email}/>

                 <div className='w-full h-[50px] p-2 bg-transparent border-2 rounded-full text-[10px] text-white border-s-white relative'>
                         <input type={hide?"password":"text"}  placeholder="Enter your password " className='w-full p-2 outline-none bg-transparent  text-[10px] text-white' onChange={(e)=>setPassword(e.target.value)} value={password}/>
                         {hide && <IoEye className="absolute top-[10px] right-[20px] h-[25px] w-[25px] text-white pxrsor-pointer" onClick={()=>setHide(false)} />}
                         {!hide && <IoEyeOff className="absolute top-[10px] right-[20px] h-[25px] w-[25px] text-white cursor-pointer" onClick={()=>setHide(true)} />}
                </div>

                 <div className='w-full h-[50px] p-2 bg-transparent border-2 rounded-full text-[10px] text-white border-s-white relative'>
                         <input type={hide?"password":"text"}  placeholder="Confirm password " className='w-full p-2 outline-none bg-transparent  text-[10px] text-white' />
                         {hide && <IoEye className="absolute top-[10px] right-[20px] h-[25px] w-[25px] text-white pxrsor-pointer" onClick={()=>setHide(false)} />}
                         {!hide && <IoEyeOff className="absolute top-[10px] right-[20px] h-[25px] w-[25px] text-white cursor-pointer" onClick={()=>setHide(true)} />}
                </div>

                <button className='h-[60px] min-w-[150px] max-w-[150px] text-2xl bg-white text-black font-semibold rounded-full  '>
                    SignIn
                </button>

                <p className='text-center mt-5 text-[20px] text-white'>Existing User?? <Link to="/signup" className='text-blue-900 '>SignUp</Link></p>


            </form>
         </div>
    </div>
  )
}

export default SignIn