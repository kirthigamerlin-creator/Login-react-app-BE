import { useState } from 'react';
import Login from './components/Login';
import Signup from './components/Signup';
import './App.css'

const App = () => {
  const [showLogin, setShowLogin] = useState(true);

  return (
    <>
      {showLogin && <Login setShowLogin={setShowLogin} />}
      {!showLogin && <Signup setShowLogin={setShowLogin} />}
    </>
  )
}

export default App
