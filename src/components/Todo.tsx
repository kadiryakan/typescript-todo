import { FaRegTrashAlt } from "react-icons/fa";
import { FaEdit } from "react-icons/fa";
import { FaCheckCircle } from "react-icons/fa";
import type { TodoType } from "../types/Types";
import { useDispatch } from "react-redux";
import { removeTodoById, updateTodo } from "../redux/todoSlice";
import { useState } from "react";

interface TodoProps{
    todoProps : TodoType
}

const Todo = ({todoProps} :TodoProps ) => {
    const {id, content} = todoProps
    const dispatch = useDispatch()

    const [editable, setEditable] = useState<boolean>(false)
    const [newTodo, setNewTodo] = useState<string>(content)

    const handleRemoveTodo = () => {
        dispatch(removeTodoById(id))
    }

    const handleUpdateTodo = () => {
        const payload:TodoType = {
            id : id,
            content : newTodo
        }
        dispatch(updateTodo(payload))
        setEditable(false)
    }

    return (
        <div className="todo-div">
            {
                editable ? <input value={newTodo} onChange={(e:React.ChangeEvent<HTMLInputElement>) => setNewTodo(e.target.value)} className="todo-edit" type="text" /> : <div>{content}</div>
            }
            
            <div>
                {
                    editable ? <FaCheckCircle onClick={handleUpdateTodo} className="todo-icon"/> : <FaEdit className="todo-icon" onClick={() => setEditable(true)}  />
                }
                <FaRegTrashAlt onClick={handleRemoveTodo} className="todo-icon remove" />
            </div>
        </div>
    );
}
 
export default Todo;