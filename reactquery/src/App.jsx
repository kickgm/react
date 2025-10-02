import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Todos from "./Todos";
 
const queryClient = new QueryClient();
 
function App() {
  return (
    <>
      <h1 className="text-center bg-slate-800 text-white text-8xl">상혀니와 함께 썽공의 길</h1>
      <QueryClientProvider client={queryClient}>
        <Todos />
      </QueryClientProvider>
    </>
  );
}
 
export default App;