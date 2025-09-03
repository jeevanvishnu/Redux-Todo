import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    todos:[]
}

const todoSlice = createSlice({
    name:"todo",
    initialState:initialState,
    reducers:{
        addTodos:(state , action)=>{
            state.todos.push({id:Date.now(), text:action.payload})
        },

        editTodos:(state,action)=>{
            const {id , text } = action.payload
            const todos = state.todos.find((e)=>e.id === id)
            if(todos)  todos.text = text
        },
        deleteTodos:(state,action)=>{
            const {id} = action.payload
          state.todos =  state.todos.filter(d => d.id !== id)
        }
    }
})

export const {addTodos,editTodos,deleteTodos} = todoSlice.actions

export default todoSlice.reducer