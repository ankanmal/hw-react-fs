import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";
import Header from "../components/Header";
import MainSection from "../components/MainSection";

const Home = () => {
  const [val, setVal] = useState("");
  const [todo, setTodo] = useState([]);
  const [flag, setFlag] = useState(false);

  const addTodo = async () => {
    let flag = 0
    try {
      setFlag(false);
      const data = {
        title: val,
      };
    todo.map((item)=> {
      if(item.title.toLowerCase() === data.title.toLowerCase())
        flag++
      return
    })
      if(flag > 0){
        console.log("Value already exist")
      }else{
      const res = await axios.post("http://localhost:9000/todo/create", data);
      console.log("resposne", res);
      setFlag(true);
      setVal("");
      }
    } catch (error) {
      console.log("Error", error);
    }
  };

  const getAll = async () => {
    try {
      const res = await axios.get("http://localhost:9000/todo/getAll");
      console.log("resposne", res.data.data);
      setTodo(res.data.data);
    } catch (error) {
      console.log("Error", error);
    }
  };

  useEffect(() => {
    getAll();
  }, [flag]);

  return (
    <>
      <Header />
      <div className="flex gap-2 max-w-md mx-auto my-4">
        <input
          value={val}
          type="text"
          placeholder="Enter task"
          onChange={(e) => setVal(e.target.value)}
          className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500 transition-colors"
        />
        <button
          onClick={() => addTodo()}
          className="px-5 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
        >
          Add
        </button>
      </div>
      <MainSection todo={todo} getAll={getAll} />
    </>
  );
};

export default Home;
