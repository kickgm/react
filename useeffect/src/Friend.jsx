
function Friend({alias,name,children}) {  // {name:"유진",alias:"SES"}
  console.log("체킁: ");
  // children의 의미만 잘 알아두면 사용하는데는 전혀 문제가 안됨!
  return (
    <div>
        <div>{name}</div>
        <div>{alias}</div>
        <div>{children}</div>
    </div>
  )
}

export default Friend