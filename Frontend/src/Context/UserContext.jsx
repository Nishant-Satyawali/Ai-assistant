import { useEffect, useRef, useState } from 'react'
import { createContext } from 'react'
import axios from "axios"
export const UserDataContext = createContext()
const UserContext = ({children}) => {
    const url = "http://localhost:8000"
    const [frontendImg,setfrontendImg]= useState(null)  
    const [backendImg,setbackendImg]= useState(null)
    const[UserData,setUserdata] =useState(null)
    const[selectedImg,setselectedImg] = useState(null)
    const[Loading,setLoading]= useState(true)
    const handleCurrentUser = async()=>{
    //   try {
    //     const result = await axios.get(`${url}/api/user/current`, {withCredentials:true})
    //     setUserdata(result.data)
    //     console.log(UserData)
    //     console.log(result.data)
    //   } catch (error) {
    //     // console.log(error)
    //     console.log("No user logged in:", error.response?.data?.message || error.message);
    //   }
    // }
    try {
    const result = await axios.get(`${url}/api/user/current`, { withCredentials: true });
    setUserdata(result.data);
  } catch (error) {
    setUserdata(null);
    console.log("No user logged in:", error.response?.data?.message || error.message);
  } finally {
    setLoading(false);
  }
    }

    const getGeminiResponse = async (command)=>{
      try {
        const result = await axios.post(`${url}/api/user/asktoassistant`,{command},{withCredentials:true})
        return result.data
      } catch (error) {
        console.log(error.message)
      }
    }

    useEffect(()=>{
      handleCurrentUser()
    },[])
     const val = {
      url,
      UserData,setUserdata,
      frontendImg,setfrontendImg,
      backendImg,setbackendImg,
      selectedImg,setselectedImg,
      getGeminiResponse
    }
  

  return (
        <UserDataContext.Provider value={val}>
            {children}
        </UserDataContext.Provider>
  )
}

export default UserContext