
function Idol({delIdol,sid,name,age}) {
  const meDel = () =>{
    // 힌트: 이 작업(리스트 제어)는 부모에서 가능
    // 부모에서 이 처리를 호출하는 함수를 받아와야 함 => 뭘로 Props로
    delIdol(sid);
  }

  return (
    <div className="border-4 border-pink-500 mb-4">
        <div> {sid} {name}</div>
        <div> {age}</div>
        <button className="border-2 text-3xl text-red-600" onClick={()=>{ meDel() }}>X 날 이조달라</button>
    </div>
  )
}

export default Idol