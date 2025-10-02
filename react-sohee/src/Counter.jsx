import { useState } from "react"

function Counter({sumChg}) {
    console.log("이게 보이면 Counter함수를 실행하는거얌!")

 const [count,setCount]  = useState(2);

  const finc = ()=>{
    setCount(count+1);
    sumChg(1);  // 자식 컴포넌트에서 부모 컴포넌트 함수 호출
  }

  const fdec = ()=> {
    setCount(oldVal => (oldVal -1));
    sumChg(-1);
  }

  return (
    <div>
        <h1>{count}</h1>
        <button onClick={finc}>+</button>
        <button onClick={fdec}>-</button>
    </div>
  )
}

export default Counter