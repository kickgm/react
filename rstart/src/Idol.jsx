function Idol({name,age}) {
 // 매개변수에 구조분해를 적용하면 간단해짐!
  return (
    <div className="idol" style={{color:"blue"}}>
       <h1>이름:{name}</h1>
       <h2>나이:{age}</h2> 
    </div>
  )
}

export default Idol