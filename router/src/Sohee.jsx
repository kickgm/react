import { useLocation, useParams, useSearchParams } from "react-router"

const Sohee = () => {
  // location 객체의 정보를 얻어 올때 사용, 그냥 location(window.location)을 바로 사용하는 사람도 있음
  const location  = useLocation();
  console.log("체킁 state : ",location.state);

  // queryString 처리 Hook!
  //const [변수명,세터] = useSearchParams();
  const [sparams,setSparams] = useSearchParams();
  //console.log("queryString 체킁 : ",sparams.getAll('girl')); // request.getParameterValues("girl");
  console.log("queryString 체킁 : ",sparams.get('girl')); // request.getParameter("girl");
  console.log("queryString 체킁 : ",sparams.get('age')); // request.getParameter("girl");

  const {snum,sname} = useParams(); // @PathVariable과 같은 방식
  console.log("체킁 :",snum);

  const fCK =  ()=>{
    // useState 세터 함수와 같은 기능 단지, 주소표시줄 쿼리스트링에만 적용됨!
    setSparams({
      name: ["지후","인섭","진호"],
      age:100
    })
  }

  return (
    <div>
        <h1> {snum} {sname} 소희짱</h1>
        <h1> {sparams.getAll("name")[2]} {sparams.get("age")}</h1>
        <button type="button" onClick={fCK}>눌러방</button>
    </div>
  )
}

export default Sohee