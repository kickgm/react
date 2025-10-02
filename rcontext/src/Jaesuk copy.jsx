import React, { useContext } from 'react'
import { jsContext, shContext } from './App';

function Jaesuk() {
const {jname,setJname}  = useContext(jsContext); // 최종적으로는 useContext만 잘 쓰면 됨!,나머진 세팅!
const { sname, salias} = useContext(shContext); // {sname:,salias: }
console.log("체킁킁: ",sname,salias);

const chgJname = (pMsg) =>{
    setJname(pMsg);
}

  return (
    <>
        <div>
            재석 {jname} {sname} {salias}
        </div>
        <button className='border-2 border-pink-500 rounded-2xl'  onClick={()=>{chgJname("예빈메롱")}}>눌러방</button>
    </>
  )
}

export default Jaesuk