import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addTodos } from './TodoSlice'

const Todo = () => {
  const [input , setInput] = useState('')
  const todos = useSelector((state)=>state.todo.todos)
  const dispatch = useDispatch()

  const handleSubmit = (e) =>{
    e.preventDefault()
    if(input.trim() !==) {
      dispatch(addTodos(input))
      setInput('')
    }

  }

  // Edit function 

  return (
    <div>
        <h1>
          Redux Todo
        </h1>
        <div className="container">
          <input onClick={(e)=>setInput(e.target.value)} type="text" placeholder='Write task' />
          <button>Add</button>
          <ul>
            <li>Hello</li>
          </ul>
        </div>
    </div>
  )
}

export default Todo