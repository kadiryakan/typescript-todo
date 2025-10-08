import { IoMdAdd } from "react-icons/io";
import { useDispatch } from "react-redux";
import { useState } from "react";
import { createTodo } from "../redux/todoSlice";
import type { TodoType } from "../types/Types";


const TodoCreate = () => {
    const dispatch = useDispatch()
    const [newTodo, setNewTodo] = useState<string>("")
    console.log(newTodo);

    const handleCreateTodo = () => {
        if(newTodo.trim().length==0){
            alert("Enter a todo!")
            return
        }

        const payload:TodoType = {
            id : Math.floor(Math.random() *99999999),
            content : newTodo
        }
        dispatch(createTodo(payload))
        setNewTodo("");
    }

    return (
        <div className="todo-create">
            <input 
            value={newTodo}
            onChange={(e:React.ChangeEvent<HTMLInputElement>) => setNewTodo(e.target.value)}
            className="todo-input" type="text" placeholder="Add new todo" />
            <IoMdAdd onClick={handleCreateTodo} className="todo-button" />
        </div>
    );
}
 
export default TodoCreate;