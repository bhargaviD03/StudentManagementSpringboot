import './App.css'
import StudentRegister from './Studentcomponent/StudentRegister'
import { Routes, Route} from 'react-router-dom'
function App() {
 
  return (
      <Routes>
        <Route path="/" element={<StudentRegister />} />
      </Routes>
  )
}

export default App
