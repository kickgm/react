import { useReducer, useRef } from 'react'

const reducer= (jy,action)=>{
    console.log("체킁:",action,jy);

    // 경우의 수가 많아지게 되면  switch문, 결국 대부분 그냥 switch문 사용
    switch (action.type) {
        case "agePlus":{
//            return {name:"진영",age:jy.age+1}
            return {...jy,age:jy.age+1}
        }
        case "ageMinus":{
//            return {name:"진영",age:jy.age-1};
            return {...jy,age:jy.age-1}
        }
        case "nameChg":{
            return {...jy,name:action.payload.name}
        }
                
        default:
            throw new Error("머냥 넌, 없는 경우얌!");
    }

}

function Counter() {
  // 처음 보면 엄청 낯설어 함.. 별거 없음!, 상태관리를 위해 씀 곧 useState와 같은데
  // 조금더 경우의 처리를 쉽게 할 수 있게 되어 있음
  // DOM Reference로 쓰는 케이스
  const txtRef = useRef(null);

  // 일반 값(Re-Rendering을 일으키지 않음)을 저장하는데도 useRef를 활용할 수 있음
  const myName = useRef("욱씬 욱씬 욱진");


  const [jy, dispatch] = useReducer(reducer, {name:"진영",age:30});
  const addCount =()=>{
    dispatch({type:"agePlus"});
  }

  const minCount = () =>{
    dispatch({type:"ageMinus"});
  }

  const chgName = () =>{
    const inputName = txtRef.current.value;
    console.log("체킁:",inputName);
    // text box 안에 있는 값으로 이름이 바뀌게 해봅니당. (생각 필요!)
    // 명령만 있으면 될 때도 있지만, 명령 처리를 위한 데이터가 추가적으로 필요할 수도 있음
    // 자유롭게 구성!
    dispatch({type:"nameChg",payload:{name:inputName}});
  }

  return (
    <div className='border-amber-300 border-4 w-[400px] h-[400px] text-center text-2xl'>
        <div className='text-center text-6xl text-amber-300' >{myName.current}</div>
        <h1>{jy.name}</h1>
        <h1>{jy.age}</h1>
        <input className='border-2 border-blue-950' type="text" ref={txtRef} defaultValue={"유진짱"} /><br/>
        <button className='border-2 border-amber-300 mr-5' onClick={addCount}>나이+</button>
        <button className='border-2 border-amber-300' onClick={minCount}>나이-</button><br />
        <button className='border-2 border-amber-300' onClick={chgName}>이름을유진으로 변경</button>
    </div>
  )
}

export default Counter