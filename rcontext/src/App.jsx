import AddTask from "./AddTask"
import TaskList from "./TaskList"
import { TasksProvider } from "./TasksProvider"
function App() {

  return (
    <> 
      <TasksProvider>
        <h1>오늘은 월요일</h1>
        <AddTask />
        <TaskList />
      </TasksProvider>
    </>
  )
}

export default App
