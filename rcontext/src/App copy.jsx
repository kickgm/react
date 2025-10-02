/* eslint-disable react-refresh/only-export-components */
import { AmbulanceIcon } from "lucide-react"
import Jaesuk from "./Jaesuk"
import { createContext, useState } from "react"

export const jsContext  = createContext();
export const shContext  = createContext();

function App() {
  // 지금 상태로는 값을 읽기가 편하다는 사실 외에, 수정을 할 수 없어서 쓸모가 없음!

  const [jname,setJname] = useState("예빈만만세");

  return (
    <>
      <jsContext.Provider  value={{jname,setJname}}>
        <shContext.Provider value={{sname:"지후",salias:"정리의신"}}>
        <h1 className="text-3xl text-pink-600">
          <AmbulanceIcon color="gray" size={5} strokeWidth={2} /> 이제 시작이얌
        </h1>
        <Jaesuk />
        </shContext.Provider>
      </jsContext.Provider>
    </>
  )
}

export default App
