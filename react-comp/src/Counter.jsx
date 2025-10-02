import { useState } from "react"

function Counter() {

console.log("체킁킁 냄새가 나!");

// Rerendering(다시 그리기) => 이걸 잘 이해하고 써야 됨! 
// 필수 Hook useState, useEffect, useRef
// 이름이 use로 시작함
// 제공되는 편리한 함수
// 함수가 return 해주는 걸, 구조 분해 해서 보통 사용함
// 무얼 return 해주는 지 문서를 안 보면 알 수 없음 => 처음 보는 hook이라면 꼭 문서나, 구글검색을 해야 함!
// react.dev 가면 좋은 설명과 예제들이 나래비로 기다리고 있음!

// 상태 관리 (곧 전역변수 관리)
   //const [count,setCount]  = useState(100);  // 두번째 함수는 관례적으로 set대문자변수명
   // 여기서 중요한 게 count값은 오직 setCount 함수를 이용해서 바꿔야만 Re-Rendering(다시 그리기)이 일어남
   
   const [haeun,setHaeun]  = useState({age:10,name:"하은 만만세"});

   //console.log("다시한번 체킁:",haeun.age);


//  let count = 1;  
  // 우리끼리 규칙 , function 안에 함수는 화살표 함수롱
  const inc = ()=>{
    //setCount(count+1);

    /* 박스가 같은 건 같은 것임!
    let he2= haeun;
    he2.age = 300;
    alert(haeun == he2); // ??
    haeun.age=200;
    */
    console.log("체킁 안 불리낭?:",haeun);
    setHaeun({...haeun,name:"밥 먹읍시당"});  // Re-Rendering은 값이 바뀌었을 때만
    
    /*
    setCount((oldVal)=>{
        console.log("이전 상태값: ",oldVal);
        return oldVal +2;
    })
    */

    //  count++;
    //alert(count);  // 눈으로 확인, 화면처리가 없기 때문에 당연한 결과!
    //document.querySelector("#is").innerHTML = count;
  }

  return (
    <div>
       <h1 id="is">{haeun.name}은 {haeun.age}살</h1>
       <button onClick={inc}> + </button>  
    </div>
  )
}

export default Counter