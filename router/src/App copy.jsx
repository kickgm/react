import { BrowserRouter, Link, NavLink, Route, Routes, useNavigate } from "react-router"
import Yujin from "./Yujin"
import Hung from "./Hung"
import Sohee from "./Sohee"
import NotFound from "./NotFound"
import Jh from "./Jh"
import Mr from "./Mr"
import Uj from "./Uj"

function App() {


  return (
    <>
    <BrowserRouter>
      <h1>라우터 할꺼에용!</h1>
      <NavLink to={"/"}   className={({isActive}) => (isActive ? "active" : "")}>홈</NavLink><br />
      <NavLink to={"/hj"} className={({isActive}) => (isActive ? "active" : "")}>형진</NavLink><br />
      <NavLink to={"/sh"} className={({isActive}) => (isActive ? "active" : "")}>소희</NavLink>
      <hr />

      <Routes>
          <Route path="/" Component={Yujin} >
            <Route path="jh" element={<Jh/>} />
            <Route path="mr" Component={Mr} />
            <Route path="uj" element={<Uj/>} />
          </Route>
          <Route path="/hj" element={<Hung />}/>
          <Route path="/sh/:snum/:sname" element={<Sohee />}/>
          <Route path="*" element={<NotFound/>}/>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
