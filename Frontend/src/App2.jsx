
import './App.css'
import { Routes , Route, Navigate } from 'react-router-dom'
import SignIn from './Pages/SignIn.jsx'
import SignUp from './Pages/SignUp.jsx'
import Customise from './Pages/Customise'
import  { UserDataContext } from './Context/UserContext'
import { useContext } from 'react'
import Home from './Pages/Home.jsx'
import Customise2 from './Pages/Customise2.jsx'
function App() {
const {UserData,setUserdata,loading} = useContext(UserDataContext)
const completedSetup = UserData?.assistantName && UserData?.assistantImg
  return (
    <>
    {/* <Routes>
      <Route path="/" element={(UserData?.assistantName && UserData?.assistantImg)?<Home/>: <Navigate to={"/customise"}/>}/>

      <Route path="/signin" element={ !UserData?<SignIn/>: <Navigate to={"/"}/> }/>

      <Route path="/signup" element={!UserData?<SignUp/>: <Navigate to={"/"}/> }/>

      <Route path="/customise" element={UserData?<Customise/>:<Navigate to={"/signin"}/>}/>

      <Route path="/customise2" element={UserData?<Customise2/>:<Navigate to={"/signin"}/>}/>

    </Routes> */}

    
     <Routes>
      {/* Home route */}
      <Route
        path="/"
        element={
          completedSetup ? <Home /> : <Navigate to="/customise" replace />
        }
      />

      {/* SignIn & SignUp routes */}
      <Route
        path="/signin"
        element={!UserData ? <SignIn /> : <Navigate to="/" replace />}
      />
      <Route
        path="/signup"
        element={!UserData ? <SignUp /> : <Navigate to="/" replace />}
      />

      {/* Customise routes */}
      <Route path="/customise" element={<Customise />} />
      <Route path="/customise2" element={<Customise2 />} />

      {/* Catch-all: redirect unknown routes to home */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    </>
  )
}

export default App
