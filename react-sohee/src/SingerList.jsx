import { useRef, useState } from "react";
import Singer from "./Singer";

// 가짜 데이터
const singers = [
    {key:1,name:"로제",song:"Gone"},
    {key:2,name:"소희",song:"준수하라"},
    {key:3,name:"욱진",song:"나그네"},
    {key:4,name:"형준",song:"아파트"},
    {key:5,name:"승완",song:"까시"}
];

function SingerList() {
  // singer배열을 상태변수(Reactive 변수로 처리해야 함)
  const [sname,setSname]=useState("");
  const [ssong,setSsong]=useState("");

  const [rsingers,setRsingers] = useState(singers);

  // 보이고 안 보이고 제어
  const [show,setShow] = useState(false);
  // 두번째 필수 Hook   useRef
  // current 속성 1개만 있는데, current가 해당 태그를 가리킴!, 곧 항상 current를 사용하게 됨!
  const  nameRef  = useRef(null);
  const  songRef  = useRef(null);


  const fShowToggle = ()=>{
    // 토글 코드 완성하시옹!, 이 코드는 나중에 강제 Re-Rendering 코드로 사용해도 됨!
    setShow(!show);  // 그저 원래값 반전만 하면 됨!
  }

  const sAdd = ()=>{
     //console.log("체킁킁:",nameRef);
     //console.log("체킁킁:",nameRef.current); // 이게 필요한 것!
     //const name = nameRef.current.value;
     //const song = songRef.current.value;
     
     const newSinger = {
         key: Math.ceil(Math.random()*100000), // 그냥 마구
         name:sname,
         song:ssong
     }

     const newSingers = [newSinger,...rsingers];// [] => new Array()임을 잊지 말장!
     setRsingers(newSingers);
     setSname("");
     setSsong("");
     /*
     nameRef.current.value ="";
     songRef.current.value ="";
     nameRef.current.focus();  // 커서주깅!
     */
     singers.push(newSinger);

     //console.log("체킁:",newSinger);
     //rsingers.push(newSinger);  
     //setRsingers([...rsingers]);      // 꼭 구분할 능력을 갖추어야 함!
  }

  const sSch = ()=>{
     // 완성 하시옹!, 가수 이름 쓰고, 껌색 누르면 동작!
        const name = nameRef.current.value;
       setRsingers(rsingers.filter(singer => singer.name == name));
  }

  const sOrg = ()=>{
    // 배열 원래대로 
    setRsingers([...singers]);
  }

  const chgName = (e)=>{
    console.log(e.target.value);
    //e.currentTarget
    setSname(e.target.value); //  Re-Rendering 발생
  }

  const chgSong = (e)=>{
    setSsong(e.target.value);
  }

  //생각은 추상적으로 크게 크게, 코드 짤때는 논리적 세세하게
  // 부모에서 할 수 있는 걸 자식에게 넘기는 것 => Props Drilling
  const delSinger = (pKey)=>{
    console.log("넘겨받은 key값:",pKey);
    // 그럼 여기에 코드 작성해 봅니다.
    setRsingers(rsingers.filter(singer => singer.key != pKey));
    
  }

  return (
    <div>
        <div style={{display:`${show?"block":"none"}`}}>
            {/*
            가수명 <input type="text" ref={nameRef}  defaultValue={"인섭"} /><br/>
            대표곡 <input type="text" ref={songRef}  defaultValue={"인생은 미완성"} /><br/>
             */}
            가수명 <input type="text" value={sname} onChange={chgName} /><br/>
            대표곡 <input type="text" value={ssong} onChange={chgSong} /><br/> 
            <button onClick={sAdd}>등록</button>
            <button onClick={sSch}>껌색</button>
            <button onClick={sOrg}>원래대로</button>
        </div>
        <button onClick={fShowToggle}>가수 추강(토글)</button>
        {
           rsingers.map(singer=>
                <Singer  delSinger={delSinger}  sKey={singer.key}  key={singer.key} name={singer.name} song={singer.song} />) 
        }
    </div>
  )
}

export default SingerList