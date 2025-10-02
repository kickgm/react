import { useState } from 'react'
import Login from './components/Login.jsx';
import FaceRecognition from './components/FaceRecognition.jsx';
import './App.css'

function App() {
    const [employeeId, setEmployeeId] = useState(null);

  return (
    <div style={{padding:20, fontFamily:'Arial, sans-serif'}}>
      <h1>얼굴인식 출근 (데모)</h1>
      {!employeeId
        ? <Login onLogin={setEmployeeId} />
        : <FaceRecognition employeeId={employeeId} onLogout={() => setEmployeeId(null)} />
      }
    </div>
  )
}

export default App
