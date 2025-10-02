import { useState, useContext, useRef } from 'react';
import { TasksDispatchContext} from './tasksContext.js';


//let nextId = 3;  // const가 아닌 전역변수가 요따구로 밖에 나와 있는 건 안 좋음
export default function AddTask() {
  const nextId = useRef(3);         // 일반 변수(reactive 상태변수 아님) 선언
  const [text, setText] = useState('');
  const dispatch = useContext(TasksDispatchContext)
  return (
    <>
      <input
        placeholder="Add task"
        value={text}
        onChange={e => setText(e.target.value)}
      />
      <button onClick={() => {
        setText('');
        dispatch({
          type: 'added',
          id: nextId.current++,
          text: text,
        });
      }}>Add</button>
    </>
  );
}

