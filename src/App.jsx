//import tags

import { useState,useEffect} from 'react'
import { FaEdit } from "react-icons/fa";
import './App.css'
import Navbar from './components/navbar'
import { v4 as uuidv4 } from 'uuid';
import { MdDelete } from "react-icons/md";




// 
function App() {
  //use state
  const [showfinished, setShowfinished] = useState(true)
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [date, setDate] = useState(new Date());
  //use effect
useEffect(() => {
  let todoString=localStorage.getItem("todos")
  if(todoString){
  let todos = JSON.parse(localStorage.getItem("todos"))
  setTodos(todos)}
}, [])




  const saveLS = (param) => {
    localStorage.setItem("todos",JSON.stringify(todos))
  }

  const toggleFinished= (e) => {
    setShowfinished(!showfinished)
  }
  

  
  const handleEdit=(e,id) =>{
    let t= todos.filter(i=>i.id==id)
    setTodo(t[0].todo)
    let newTodos= todos.filter(item=>{
      return item.id !== id
    });
    setTodos(newTodos)
    saveLS()
  }
  const handleDelete=(e,id)=>{
  let newTodos= todos.filter(item=>{
    return item.id !== id
  });
  setTodos(newTodos)
  saveLS()
  }

  
  const handleAdd=()=>{
    setTodos([...todos, {id:uuidv4(), todo, isCompleted: false}])
    setTodo("")
    saveLS()
  }
  const handleText=(e) =>{
    setTodo(e.target.value)
    
  }
 const handleCheckbox=(e) => {
  
   let id=e.target.name
 
   let index= todos.findIndex(item => {
     return item.id == id
   })
   let newTodos=[...todos]
   newTodos[index].isComplete= !newTodos[index].isComplete
   setTodos(newTodos)
   saveLS()
   }
 
  return (
    <>
    <Navbar/>
      <div  className="mx-3  md:container md:mx-auto max-w-6xl rounded-xl bg-violet-300 my-3 p-2 min-h-[80vh] md:w-1/2">

        <div className="addtodo my-5 flex flex-col gap-3">
          <h1 className='font-extrabold text-center text-2xl font-mono'>YTASK - MANAGE YOUR TODOS AT A PLACE 😉</h1>
          <h2 className="text-lg font-serif">Add a todo</h2>
          <input type="text "  onChange={handleText} value={todo} className='w-full py-1 rounded-xl  '/>
          <button onClick={handleAdd} disabled={todo.length<=3} className='p-3  py-1  my-1 rounded-md  bg-violet-500 hover:bg-violet-700  hover:font-bold  text-white '>Save</button>
        </div>
        <input className='my-4 mx-1 font-serif' onChange={toggleFinished} type="checkbox" checked={showfinished} /> Show Finished
        <div className='h-[1px] w-full bg-slate-600 my-2'></div>
         <h1 className='font-bold text-lg font-serif'>Your Todos</h1>
          <div className="todos font-serif">
            {todos.length==0 && <div className='notodo m-5 text-slate-800'>No todos to display</div>}
            { todos.map(item=>{

          
           return (showfinished|| !item.isComplete) && <div key={item.id} className={"todo   flex md:w-3/2 justify-between"}>
            <div className='flex gap-5 '>
                <input onChange={handleCheckbox} type="checkbox" name={item.id} checked={item.isComplete} className="checkbox" />
                     <div  className={item.isComplete?"line-through" :""}>{item.todo}</div>
                     <span className='mx-32'>{date.toDateString()}</span>
            </div>
                     <div className="buttons flex h-full font-serif">
                      <button onClick={(e)=>{handleEdit(e,item.id)}} className='edit p-2 py-1 mx-2 my-1 bg-violet-500 hover:bg-violet-700 rounded-md hover:font-bold  text-white'><FaEdit /></button>
                      <button onClick={(e)=>{handleDelete(e,item.id)}}  className='Delete  p-2 py-1 mx-2 my-1 bg-violet-500 hover:bg-violet-700 rounded-md hover:font-bold  text-white'><MdDelete/></button>
                     </div>
                 </div>
           })}
          </div>
      </div>
    </>
  )
}

export default App
