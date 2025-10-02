

const aUrl = "https://api.dicebear.com/9.x/adventurer/svg?seed=";
// 매개변수에 구조분해 적용!
function Friend({name,alias}) {

  return (
    <div>
        <img src={`${aUrl}${name}`} width={150} height={150} alt="아바탕" />
        <div>이름:{name} </div>
        <div>별명:{alias} </div>
        <hr style={{color:"pink"}} />
    </div>
  )
}

export default Friend