import { useContext, useRef } from 'react'
import { setContext, yhContext } from './App'

function Juyoung() {
  // useContext 훅 함수는 Provider의 value에 세팅한 값을 return 해줌
  const idol  = useContext(yhContext);
  const setIdol  = useContext(setContext);
  const nameRef = useRef();
  const aliasRef = useRef();

  const nameChg = ()=>{
    const nameVal= nameRef.current.value;
    const aliasVal= aliasRef.current.value;
    console.log("체킁:",nameVal); // 항상 이상하면 눈으로 확인하는 습관!
    
    // 수정 할 때 많이 사용되는 방식 앞에 ... 전개 연산자로 기존값 그대로 기술하고
    // 그 뒤에 수정하고 싶은 속성:값 나열,  새 속성 추가 때도 이런식으로 많이 사용
    setIdol({...idol,name:nameVal,alias:aliasVal});
    
  }

  return (
    <>
    <div>
        이름 <input type="text" ref={nameRef} defaultValue={""} />
        별명 <input type="text" ref={aliasRef} defaultValue={""} />
        <button onClick={nameChg}>체인징</button>
    </div>
    <div style={{backgroundColor:"blue",color:"white"}}>
        <h1 >이름 {idol.name}</h1>
        <h2>별명 {idol.alias}</h2>
    </div>
   </>
  )
}

export default Juyoung