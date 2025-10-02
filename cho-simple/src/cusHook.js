import { useContext, useEffect, useRef, useState } from "react";
import { idolContext } from "./idolContext";
import axios from "axios";

const API_URL = "http://localhost:8080/api";

// 아주 무리해서 통채로 정리
export function useTotal() {

    const [name, setName] = useState("");
    const [age, setAge] = useState(20);
    const [flag, setFlag] = useState(false);
    const sidRef = useRef();

    const { idols, idolsDispatch } = useContext(idolContext);
    //const  {idols,idolsDispatch} = useJinyoung(); 


    // 사이드 이펙트
    useEffect(() => {
        axios.get(`${API_URL}/idols`).then(resp => {
            // 가져온 데이터를 가지고 Re-Rendering 을 하려면 dispatch
            idolsDispatch({
                type: "getIdols",
                payload: resp.data
            });
        })
    }, [flag])

    const nameChg = (e) => {
        setName(e.target.value);
    }

    const ageChg = (e) => {
        setAge(e.target.value);
    }

    const addIdol = (e) => {
        e.preventDefault(); // submit 막깅
        const newIdol = {
            sid: Math.ceil(Math.random() * 999999999),
            name,
            age
        }
        axios.post(`${API_URL}/idols`, newIdol).then((resp) => {
            console.log("습관적 체킁:", resp.data); // 항상 값을 확인하는 습관이 디버깅 고수를 만듬!
            // 지금 상황은 dispatch를 할 필요가 없음
            setFlag(!flag);  // 그저 계속 뒤집기
        })
    }

    const modIdol = () => {
        // 코드를 완성 하시옹!
        const mIdol = {
            sid: sidRef.current.value,
            name,
            age
        }
        axios.put(`${API_URL}/idols`, mIdol).then((resp) => {
            console.log("습관적 체킁:", resp.data); // 항상 값을 확인하는 습관이 디버깅 고수를 만듬!
            // 지금 상황은 dispatch를 할 필요가 없음
            setFlag(!flag);  // 그저 계속 뒤집기 => List 다시 가져오기 => useEffect 안에 내용 실행
        })
    }

    // jsx에서 사용하는 것만 return으로 내보내 줌
    return { idols, addIdol, sidRef, name, nameChg, age, ageChg, modIdol }

}
