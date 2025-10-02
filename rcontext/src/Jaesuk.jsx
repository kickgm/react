import { useContext } from "react"
import { TasksContext, TasksDispatchContext } from "./TasksContext";

function Jaesuk() {

  const myTasks = useContext(TasksContext);
  console.log("체로롱",myTasks);
  const myDispatch = useContext(TasksDispatchContext);
  console.log("체킁킁:",myDispatch);

  return (
    <>
        <div>
            재석 
        </div>
    </>
  )
}

export default Jaesuk