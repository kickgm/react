

const aURL = "https://api.dicebear.com/9.x/big-smile/svg?seed=";

function Singer({sKey,name,song,delSinger}) {

  const delMe = ()=>{
    // 코드 완성 하시옹!, 어찌하면 좋을 까용!, 3분!
    // Props Drilling 부모만 할 수 있는 일 => 그걸 자식이 호출할 수 있게 
    delSinger(sKey);  // 부모 컴포넌트의 함수 호출!
  }

  return (
    <div style={{border:"5px groove pink"}}>
       <img src={`${aURL}${name}`} width={150} height={150} />
       <h1>{sKey} 이름 {name}</h1>
       <h1>대표곡 {song}</h1>
       <button onClick={delMe}>나를 지워주삼(X)</button>
    </div>
  )
}

export default Singer