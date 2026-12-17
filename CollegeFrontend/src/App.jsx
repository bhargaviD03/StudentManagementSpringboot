import './App.css'
import StudentRegister from './Studentcomponent/StudentRegister'
import { Routes, Route} from 'react-router-dom'
import StudentLogin from "./Studentcomponent/StudentLogin.jsx";
import Home from "./Studentcomponent/Home.jsx";
function App() {
 
  return (
      <Routes>
          <Route path="/" element={<StudentLogin />} />
        <Route path="/register" element={<StudentRegister />} />
          <Route path="/home" element={<Home />}/>
      </Routes>
  )
}

export default App
