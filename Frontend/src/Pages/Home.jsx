import { UserDataContext } from '../Context/UserContext'
import { useContext, useRef } from 'react'
import { IoIosArrowBack } from "react-icons/io";
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useEffect,useState } from 'react';
import aiImg from "../assets/AI.gif";
import userImg from "../assets/user.gif"
const Home = () => {
  const [activated, setActivated] = useState(false);
  const [userText,setUserText] = useState("");
  const [aiText,setAiText] = useState("");
  const navigate = useNavigate()
  const {UserData,selectedImg,backendImg,url,setUserdata,getGeminiResponse} = useContext(UserDataContext);
  const synth = window.speechSynthesis;
  const [listening,setlistening] = useState(false);
  const isSpeakingRef = useRef(false);
  const recognitionRef = useRef(null);
  const activatedOnceRef  = useRef(false); //sugg used in handle activation

  const handleLogOut = async ()=>{
    try {
      await axios.get(`${url}/api/auth/logout`,{withCredentials:true})
    } catch (error) {
      console.log(error)
    }finally {
    // Clear user context and navigate in both success or failure
    setUserdata(null);
    navigate("/signup", { replace: true });
  }
  }


//   // synth.cancel();
//   const utterance = new SpeechSynthesisUtterance(text);

//   // Optionally, pick a voice
//   const voices = synth.getVoices();
//   if (voices.length > 0) {
//     utterance.voice = voices[0];
//   }

//   setTimeout(() => {  // CHANGED
//       synth.speak(utterance);
//     }, 100); 
// }



// useEffect(() => {
//   const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
//   const Recognition = new SpeechRecognition();
//   Recognition.lang = "en-US";
//   Recognition.continuous = true;
//   Recognition.start();

//   Recognition.onresult=async(e)=>{
//     const transcript = e.results[e.results.length-1][0].transcript.trim()
//     if(transcript.toLowerCase().includes(UserData.assistantName.toLowerCase())){
//       Recognition.stop(); // CHANGED: stop listening while speaking
//         const data = await getGeminiResponse(transcript);
//         console.log(data)
//         speak(data.response);
//         Recognition.start(); // CHANGED
//       Recognition.start();
//     }
    
//     console.log(transcript)

//   }
// }, []);

const startRecognition =()=>{
  try {
    recognitionRef.current?.start();
    setlistening(true);
  } catch (error) {
    if(!error.message.includes("start")){
      console.error("Recognition error: ",error)
    }
  }
}


const speak = (text) => {
  synth.cancel();
  isSpeakingRef.current = true;

  try {
    recognitionRef.current?.stop();
  } catch {}

  const utterance = new SpeechSynthesisUtterance(text);

  utterance.onend = () => {
    isSpeakingRef.current = false;
    try {
      recognitionRef.current?.start();
    } catch {}
  };

  synth.speak(utterance);
};



const handleCommand = (data)=>{
  const{type,userinput,response}=data;
  speak(response);

  if(type === 'google_search'){
    const query = encodeURIComponent(userinput);
    window.open(`https://www.google.com/search?q=${query}`,'_blank');
  }

  if(type === 'calculator_open'){
    window.open(`https://www.google.com/search?q=calculator`,'_blank');
  }
  if(type === 'instagram_open'){
    window.open(`https://www.instagram.com/`,'_blank');
  }
  if(type === 'facebook_open'){
    window.open(`https://www.facebook.com/`,'_blank');
  }
  if(type === 'weather_show'){
    window.open(`https://www.google.com/search?q=weather`,'_blank');
  }
  if(type === 'youtube_search' || type === 'youtube_play'){
    const query = encodeURIComponent(userinput);
    window.open(`https://www.youtube.com/results?search?q=${query}`,'_blank');
  }

}



useEffect(() => {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  const Recognition = new SpeechRecognition();
  Recognition.lang = "en-US";
  Recognition.continuous = true;
  Recognition.interimResults = false;

  recognitionRef.current = Recognition;

  Recognition.onstart = () => {
    setlistening(true);
  };

  Recognition.onend = () => {
    setlistening(false);

    // 🔁 auto-restart ONLY if AI is not speaking
    if (!isSpeakingRef.current) {
      setTimeout(() => {
        try {
          Recognition.start();
        } catch (e) {}
      }, 800);
    }
  };

  Recognition.onerror = () => {
    setlistening(false);
  };

  Recognition.onresult = async (e) => {
    const transcript =
      e.results[e.results.length - 1][0].transcript.trim();

    setUserText(transcript);

    if (
      transcript.toLowerCase().includes(
        UserData.assistantName.toLowerCase()
      )
    ) {
      Recognition.stop();
      let data;

      try {
        data = await getGeminiResponse(transcript);
        console.log("User said: ", transcript);
        console.log("Assistant response: ", data?.response);
      } catch (err) {
        console.error("Gemini request failed", err);
        return;
      }

      if (!data || !data.response) {
        console.warn("Invalid Gemini response", data);
        return;
      }

      setAiText(data.response);
      setUserText("");
      handleCommand(data);
    }
  };

  // 👆 USER GESTURE REQUIRED
  const activate = () => {
    Recognition.start();
    setActivated(true);
    window.removeEventListener("pointerdown", activate);
  };

  if (!activated) {
    window.addEventListener("pointerdown", activate);
  }

  return () => {
    try {
      Recognition.stop();
    } catch {}
    window.removeEventListener("pointerdown", activate);
  };
}, []);



  return (
    <div className='w-full h-[100vh] bg-gradient-to-t from-[black] to-[#191975] flex justify-center items-center flex-col relative'>

      <IoIosArrowBack className='text-white absolute top-[25px] left-[25px] text-5xl' 
      onClick={()=>navigate("/customise2")}
      />

      <button className='h-[60px] min-w-[150px] max-w-[150px] text-2xl bg-white text-black font-semibold rounded-full absolute top-[25px] right-[25px]' onClick={()=>{
        navigate("/customise")
      }}>Customise</button>

      <button className='h-[60px] min-w-[150px] max-w-[150px] text-2xl bg-white text-black font-semibold rounded-full absolute top-[100px] right-[25px]' onClick={()=>handleLogOut()}>LogOut</button>

      <div className='flex justify-center items-center flex-col overflow-auto '>
        <img src={UserData?.assistantImg} alt=""  className='max-h-[600px] max-w-[500px]'/>
      </div>
      <h1 className='text-white my-4'>I'm {UserData?.assistantName}</h1>
      {!aiText && activatedOnceRef.current && <img src={userImg} alt='UserImg' className='w-[200px]'></img>}
      {aiText && <img src={aiImg} alt='AiImg' className='w-[200px]'></img>}
      <h1 className='text-white'>{aiText?aiText:userText}</h1>

    </div>
  )
}

export default Home