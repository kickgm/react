/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react"
// useEffect를 사이드 이펙트라 부름
// 비동기 처리 블록을 만들기 위해서
// 동작 파악이 중요(파악만 되면, 잘 활용(요게 잘 안되는데 시간이  쪼금 필요)하면 됨)
// 두번째 매개변수가 dependency라 불림
// dependency가 []가 딱 한번만(첫번째 렌더링 때) 실행됨
// []안에 무언가 적으면 그게 바뀔때마다 실행됨!
function App() {
  const [toggle,setToggle] = useState(false);

  useEffect(()=>{
     console.log("체킁",toggle);

     // 의존하는 것을 이 안에서 바꾸면 재귀호출이 되어서 무한루프에 빠지게 됨
     // 초보자들이 많이 하는 실수!
     //setToggle(!toggle); //??

     // 함수 리턴, unmount 될때 실행 시키고 싶은 내용을 담아서 
     // 일반적으로 쉽게 볼 수는 없는데, 아주 가끔 오동작이 의심스러울 코드가 있다면
     // 초기화 루틴을 담은 함수를 만들어 줌!
     // clearTimeout이 들어간 코드를 아주 가끔 볼 수 있음
     return ()=>{
        console.log("난 unmount 될때 실행 될 함수얌");
     }

  },[toggle]);

  // 강제 리렌더링
  const fToggle = ()=>{
    setToggle(!toggle);  // 상태변수값 변경으로 강제 리렌더링 유발!
  }

  return (
    <>
      <h1 className="text-3xl">이제 넘 중요한 useEffect</h1>
      <button onClick={fToggle}>토글</button>
    </>
  )
}

export default App
