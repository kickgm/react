import Haeun from "./Haeun"
import Idol from "./Idol"
// 서버로 받았다고 가정되는 가짜 데이텅
const myIdols = [
   {name:"유진",age:19},
   {name:"영하",age:17},
   {name:"영상",age:15},
   {name:"영도",age:21},
   {name:"영영",age:32}
];


function App() {

  // 항상 부모 1개만 return 되도록 해야함!
  return (
    <>
      <h1>자 이제 시작이얌</h1>
      {
        myIdols.length && myIdols.map((idol,idx)=> <Idol key={idx} name={idol.name} age={idol.age} /> )
      }
    </>
  )
}

export default App