import { useState,useEffect } from "react"

import { MdUpdateDisabled } from "react-icons/md";
import { MdDeleteOutline } from "react-icons/md";
import styles from  './todo.module.css'
export default function  Practice(){

const [task,setTask]=useState(["gaming","playing"])

const [input,setInput]=useState("")
    function Handlechage(e){
setInput(e.target.value)
    }

    function Addtodo(e){
        e.preventDefault()
       
setTask([...task,input])
setInput("")
       
    }


    function HandleDelete(index){
        window.confirm("are you sure you want to delete this item")
        let fileterdata=task.filter(item=>item!=index)
        
        setTask(fileterdata)
   

    }

    function UpdateTodo(index){
        let tododata=task.filter(item!=index)
        console.log(tododata)
    }




    function SearchItem(){
        
    }

    return (
        <div className={styles.todContainer}>

<h3>To do app</h3>
<div className={styles.inptContainer}>
<input type="text"   value={input} name="todo" placeholder="Enter your task here " className={styles.inputData}onChange={Handlechage}/>
<button onClick={Addtodo} className={styles.todoBtn}>AddTask</button>


</div>
<input type="text" placeholder="Search Item" className={styles.searchit} />
<div className={styles.listContainer}>
{task.map((item,index)=>(
    <div className={styles.itemContainer} key={index}>
        {item} <button  className={styles.update}><MdUpdateDisabled onClick={(index)=>UpdateTodo(item.index)} /></button> <button className={styles.delete} onClick={(index)=>HandleDelete(index)}><MdDeleteOutline />
</button>
        </div>
))}

        </div>
        </div>
    )
}