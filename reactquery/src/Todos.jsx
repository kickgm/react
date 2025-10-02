import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useRef } from "react";
import { v4 as uuidv4 } from "uuid";
 
function Todos() {
  const queryClient = useQueryClient();
 
  const manRef = useRef(null);
  const todoRef = useRef(null);
 
  // useQuery
  const { data, error, isPending } = useQuery({
    queryKey: ["getTodos"], // 고유값만 주면 된당.
    queryFn: async () => {
      // 서버에서 값을 가져올 비동기 함수, Promise를 리턴!
      const response = await axios.get("http://localhost:8272/todos");
      return response.data;
    },
  });
 
  //useMutation
  const { mutate: insertMute } = useMutation({
    mutationFn: async (newTodo) => {
      await axios.post("http://localhost:8272/todos", newTodo);
    },
    onSuccess: () => {
      alert("추가 성공");
      queryClient.invalidateQueries(["getFriends"]); // 요거에 의해 useQuery 다시 실행!
    },
  });
 
  console.log("디버깅", data, error, isPending);
 
  const regTodo = async (e) => {
    e.preventDefault();
    let newTodo = {
      id: uuidv4,
      man: manRef.current.value,
      text: todoRef.current.value,
    };
    console.log("항상 체킁:", newTodo);
    insertMute(newTodo);
  };
 
  if (isPending) return <div>아직 지둘령</div>;
  if (error) return <div>헉 에러 {error.message}</div>;
 
  // 아래는 성공했을 때... 여기서도 re-rendering은 잊지 말길
  return (
    <>
      <div className="border-2 border-solid border-blue-500 pb-4 text-3xl pl-50 pt-5">
        <form onSubmit={regTodo}>
          담당자{" "}
          <input
            type="text"
            className="border-3 border-amber-600 rounded-2xl text-center"
            ref={manRef}
            defaultValue={"꾸므리"}
          />
          <br />
          할일{" "}
          <input
            type="text"
            className="border-3 ml-7 m-3 border-amber-600 rounded-2xl text-center"
            ref={todoRef}
            defaultValue={"전부다"}
          />
          <br />
          <button className="border-amber-300 bg-slate-900 ml-25 p-3 text-5xl text-white w-80 border-2 rounded-3xl">
            등록
          </button>
        </form>
      </div>
      <div>
        {data.map((todo) => (
          <div
            key={todo.id}
            className="border-2 border-solid border-pink-500 pb-4 mb-2"
          >
            <div className="text-2xl m-3 pl-4">
              담당자:{" "}
              <span className="text-violet-500 font-extrabold pl-8">
                {todo.man}
              </span>
            </div>
            <div className="text-4xl pl-6">
              할 일:{" "}
              <span className="text-red-900 font-extrabold">{todo.text}</span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
 
export default Todos;