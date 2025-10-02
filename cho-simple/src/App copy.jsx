/* eslint-disable react-refresh/only-export-components */
import { createContext, useState } from "react"
import Juyoung from "./Juyoung";

// context 생성
export const yhContext   = createContext();
export const setContext   = createContext();
const ybInfo = {
  name:"예빈",
  alias:"욜씸" 
}

function App() {
  const [idol,setIdol] = useState(ybInfo);
  return (
    <>
      <yhContext.Provider value={idol}>
        <setContext.Provider value={setIdol}>
          <h1>이제 시작이얌</h1>
          <Juyoung />
        </setContext.Provider>
      </yhContext.Provider>
    </>
  )
}

export default App
