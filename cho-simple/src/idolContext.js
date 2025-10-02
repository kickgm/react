// 리팩토링에 의해 소스 분리, 목적은 성능과 가독성
import { createContext, useContext } from "react";

export const idolContext = createContext();

// 이건 개발자가 만들어 주어야 함!
export const idolReducer = (idols,action)=>{

  switch (action.type) {
    case "getIdols":{
       return [...action.payload]; 
    }
  
    default:
       throw new Error("그런 케이스는 없는딩!");
  }

}


// 커스텀 hook 사용자가 만드는 hook
// 이름은 use로 시작해야 함, 함수 안엔느 제공되는 hook이 사용되어야 함

export const useJinyoung = () =>{
  return useContext(idolContext);
}