import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addTodos, deleteTodos, editTodos } from './TodoSlice'

const Todo = () => {
  const [input , setInput] = useState('')
  const todos = useSelector((state)=>state.todo.todos)
  const dispatch = useDispatch()

  const handleSubmit = (e) =>{
    
    if(input.trim() !== '') {
      dispatch(addTodos(input))
      setInput('')
    }

  }

  // Edit function 

  const handleEdit = (id , currentText) =>{
    const newText = prompt('Edit todo', currentText)
    if(newText !== null && newText.trim() !== '')
    dispatch(editTodos({id,text:newText}))
  }

  // Delete-function

  const handleDelete =(id)=>{
    dispatch(deleteTodos({id}))
  }

  return (
    <div>
        <h1>
          Redux Todo
        </h1>
        <div className="container">
          <input onChange={(e)=>setInput(e.target.value)} type="text" placeholder='Write task' />
          <button onClick={()=> handleSubmit()}>Add</button>
          <ul>
            {todos.map((todo)=>
            <li key={todo.id}>{todo.text}
            <button onClick={()=>handleEdit(todo.id,todo.text)}>Edit</button>
            <button onClick={()=>handleDelete(todo.id)}>Delete</button>
            </li>
            
            )}
          </ul>
        </div>
    </div>
  )
}

export default Todo