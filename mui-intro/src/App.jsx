import Button from "@mui/material/Button";
function App() {

  return (
    <>
        <h1>MUI 이게 뭐양</h1>
        <Button variant="outlined" color="error" size="small">mui 버튼</Button>
        <Button sx={{color:"green", backgroundColor:"white"}} variant="contained">mui 버튼</Button>
        <Button variant="text">mui 버튼</Button>
    </>
  )
}

export default App
