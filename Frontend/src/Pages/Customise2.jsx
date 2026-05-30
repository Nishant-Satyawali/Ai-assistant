import { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { UserDataContext } from '../Context/UserContext'
import axios from 'axios'
import { IoIosArrowBack } from "react-icons/io";

const Customise2 = () => {
    const {UserData,selectedImg,backendImg,url,setUserdata} = useContext(UserDataContext)
    const navigate = useNavigate()
    const [AssistantName,setAssistantName] = useState( UserData?.AssistantName || "")

    const handleUpdateAssistance = async ()=>{
      const formData = new FormData()
      formData.append("assistantName",AssistantName)

      if(backendImg){
        formData.append("imageURL",backendImg)
      }else{
        formData.append("imageURL",selectedImg)
      }

      const result = await axios.post(`${url}/api/user/update`,formData,{withCredentials:true})
      console.log(result.data)
      setUserdata(result.data)
    }
  return (
    <div className='w-full h-[100vh] bg-gradient-to-t from-[black] to-[rgb(25,25,117)] flex justify-center items-center flex-col relative'>
      <IoIosArrowBack className='text-white absolute top-[25px] left-[25px] text-5xl' 
      onClick={()=>navigate("/customise")}
      />
        <h1 className='mb-6 text-4xl text-center text-white'>Enter Your <span className='text-blue-900'>Assistant</span> Name</h1>

        <input  type="text" placeholder='eg. Anaya' className=' w-full max-w-[600px] h-[60px]  py-2  px-4 bg-transparent border-2 rounded-full text-[15px] text-white border-s-white' required ={AssistantName} onChange={(e)=>setAssistantName(e.target.value)}/>

        {AssistantName && <button className='h-[60px] min-w-[150px] max-w-[150px] text-2xl m-6 bg-white text-black font-semibold rounded-full' onClick={()=>{
          handleUpdateAssistance()
          navigate("/")
        }}>Next</button> }
    </div>
  )
}

export default Customise2