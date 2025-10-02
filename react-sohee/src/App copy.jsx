import { useState } from "react"
import Counter from "./Counter"

function App() {
  const [sum,setSum] = useState(6);

  const sumChg = (pNum)=>{
    setSum(sum+pNum);
  }

  return (
    <>
      <h1>이제 시작이얌</h1>
      {/* 함수 전달 props, 전달은 부모가 자식에게만 할 수 있음-> 단방향 
          Vue,  Angular는 양방향!
          그래서 이 단순 예제는 생각보다 중요함!  => Props Drilling
      */}
      <Counter sumChg={sumChg} />
      <div style={{backgroundColor:"blue",height:"2px"}}></div>
      <Counter sumChg={sumChg} />
      <div style={{backgroundColor:"blue",height:"2px"}}></div>
      <Counter sumChg={sumChg} />
      <div style={{backgroundColor:"blue",height:"2px"}}></div>
      <div>
          <h1>Sum은 {sum}</h1>
      </div>
    </>
  )
}

export default App
