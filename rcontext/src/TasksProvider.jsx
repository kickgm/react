// 자주 쓰는 형태로 변경 중, 모양만 간단하게 ...
// Provider를 보통 분리해서 만들어 씀!

import { useReducer } from "react";
import { TasksContext, TasksDispatchContext, tasksReducer } from "./tasksContext";

/*가짜 데이터!
const initialTasks = [
  { id: 0, text: '소희가 지겹다함', done: true },
  { id: 1, text: '미르는 미륵보살', done: false },
  { id: 2, text: '주영인 마음에 흑심이', done: false }
];
*/

export function TasksProvider({ children }) {
  const [tasks, dispatch] = useReducer(tasksReducer,[]);

  return (
    <TasksContext.Provider value={tasks}>
      <TasksDispatchContext.Provider value={dispatch}>
        {children}
      </TasksDispatchContext.Provider>
    </TasksContext.Provider>
  );
}