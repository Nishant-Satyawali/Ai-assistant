import './App.css'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useContext } from 'react'
import { UserDataContext } from './Context/UserContext'

import SignIn from './Pages/SignIn.jsx'
import SignUp from './Pages/SignUp.jsx'
import Customise from './Pages/Customise.jsx'
import Customise2 from './Pages/Customise2.jsx'
import Home from './Pages/Home.jsx'

function App() {
  const { UserData, loading } = useContext(UserDataContext)
  const completedSetup = UserData?.assistantName && UserData?.assistantImg

  // Show loading spinner while checking current user
  // if (loading) return <div className="text-white text-center mt-10">Loading...</div>/

  return (
    <Routes>
      {/* Home route */}
      <Route
        path="/"
        element={
          !UserData
            ? <Navigate to="/signin" replace />
            : completedSetup
              ? <Home />
              : <Navigate to="/customise" replace />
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
      <Route
        path="/customise"
        element={!UserData ? <Navigate to="/signin" replace /> : <Customise />}
      />
      <Route
        path="/customise2"
        element={!UserData ? <Navigate to="/signin" replace /> : <Customise2 />}
      />

      {/* Catch-all: redirect unknown routes to home */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
