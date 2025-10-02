import friends from "./dummy"
import Friend from "./Friend"

function FriendList() {
  // 테스트  화면에 예빈이만 나오게 하시옹, 제한 시간 3분!
  // 힌트 filter 사용! 
  return (
    <>
    {
        /*
        friends.map((frd,idx)=>{
          return (<Friend key={idx} name={frd.name} alias={frd.alias} />)
        })
        */
        //friends.map((frd,idx)=>(<Friend key={idx} name={frd.name} alias={frd.alias} />))

        // filter는 return 값  true/false로 새 배열에 담을지 담지 않을지 결정(곧 검색!)
        // 배열의 map / filter /sort 꼭 손에 익힐 것!
        
        /*
        friends.filter(frd=> frd.name=="미르")
               .map((frd,idx)=>(<Friend key={idx} name={frd.name} alias={frd.alias} />))
        */
        // 이름순으로 정렬해서 뿌리고 싶다면
        friends.sort((a,b)=>{
            if(a.name < b.name) return 1;
            return -1;
        }).map((frd,idx)=>(<Friend key={idx} name={frd.name} alias={frd.alias} />))

    }
    </>    
  )
}

export default FriendList