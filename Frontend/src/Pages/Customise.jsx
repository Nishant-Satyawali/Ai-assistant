import Card from "../components/Card.jsx"
import img1 from "../assets/image1.jpeg"
import img2 from "../assets/image2.jpeg"
import img3 from "../assets/image3.jpeg"
import img4 from "../assets/image4.jpg"
import { MdOutlineDriveFolderUpload } from "react-icons/md";
import { useRef, useState } from "react"
import {UserDataContext} from "../Context/UserContext.jsx"
import { useContext } from "react"
import {useNavigate } from "react-router-dom"

const Customise = () => {
  const navigate = useNavigate()  
  const {
      frontendImg,setfrontendImg,
      backendImg,setbackendImg,
      selectedImg,setselectedImg
    } = useContext(UserDataContext)
  const inputImg = useRef()

  const handleImg=(e)=>{
    const file = e.target.files[0]
    setbackendImg(file)
    setfrontendImg(URL.createObjectURL(file))
  }
  return (
    <div className='w-full h-[100vh] bg-gradient-to-t from-[black] to-[#191975] flex justify-center items-center flex-col'>
      <div className="w-[90%] w-max-[60%] flex justify-center items-center gap-3 ">
        <Card images={img1}/>
        <Card images={img2}/>
        <Card images={img3}/>
        <Card images={img4}/>
        <div className={`w-[150px] h-[250px] border-2 rounded border-[#181845] bg-[#0d0d2b] overflow-hidden hover:shadow-2xl hover:border-white hover:shadow-blue-900 hover:cursor-pointer flex justify-center items-center text-white ${selectedImg=='input' ? `border-white shadow-2xl shadow-blue-900`:null}`} onClick={()=>{
          inputImg.current.click()
          setselectedImg("input")
        }}> 
          <input type="file" accept="image/*" hidden ref={inputImg} onChange={handleImg} />
          {!frontendImg && <MdOutlineDriveFolderUpload className="h-7 w-7"/> }
          {frontendImg && <img src={frontendImg} className="h-full object-cover"/>}
          </div>
      </div>
      { selectedImg && <button className='h-[60px] min-w-[150px] max-w-[150px] text-2xl m-6 bg-white text-black font-semibold rounded-full' onClick={()=>navigate('/customise2')}>Next</button> }
      
    </div>
  )
}

export default Customise