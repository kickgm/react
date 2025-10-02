// 타입스크립트의 최대 장점은 런타임에 문제를 찾는게 아니고 
// 코드 작성시에 미리 문제 될 수 있는 부분을 찾을 수 있다는 것!
// 100% 전부는 아님!
// 단점은 귀찮다!! => 습관이 잘못되었다.!

// 커스텀 타입 정의
/*
type Idol = {
    name:string,
    age?:number | string | undefined
}
*/
// type 대신 interface를 써도 됨!
interface Idol {
    name:string,
    age?:number | string | undefined
}

function merong(pArg:Idol):number{
    console.log("체킁:",pArg.name);
    return 337;
}


merong({
    name:"유진",
    age:"200"
});