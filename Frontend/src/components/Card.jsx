import { UserDataContext } from "../Context/UserContext"
import { useContext } from "react"
const Card = ({images}) => {
   const {
      url,
      UserData,setUserdata,
      frontendImg,setfrontendImg,
      backendImg,setbackendImg,
      selectedImg,setselectedImg
    } = useContext(UserDataContext)
  return (
    <div className={`w-[150px] h-[250px] border-2 rounded border-[#181845] bg-[#0d0d2b] overflow-hidden hover:shadow-2xl hover:border-white hover:shadow-blue-900 hover:cursor-pointer ${selectedImg==images ? "border-white shadow-2xl shadow-blue-900": null}`} onClick={()=> {
      setselectedImg(images)
      setbackendImg(null)
      setfrontendImg(null)
      }}> 
    <img src={images} className='h-full object-cover' />
    </div>
  )
}

export default Card