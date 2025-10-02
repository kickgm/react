import IdolList from "./IdolList";
import IdolProvider from "./IdolProvider";

function App() {
  return (
    <>
     <IdolProvider>
          <h1>예빈 아이돌스</h1>
          <IdolList />
     </IdolProvider> 
    </>
  )
}

export default App
