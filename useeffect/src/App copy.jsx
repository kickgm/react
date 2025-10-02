import { useState } from "react"
import Friend from "./Friend"
import Insub from "./Insub"
import Jiho from "./Jiho"

function App() {
  
  const [toggle,setToggle] = useState(true);

  const chgBest = ()=>{
    // 인섭 / 지호 토글 되도록 작성!, 제한시간 5초
    setToggle(!toggle);
  }

  return (
    <>
      <h1 className="text-3xl">이제 시작이얌</h1>
      <Friend name={"유진"} alias={"SES"}>
        {  toggle? <Insub />: <Jiho /> }
      </Friend>
      <button  onClick={chgBest}  className="cursor-pointer border-4 border-emerald-500">유진의 베스트친구는?</button>
    </>
  )
}

export default App
