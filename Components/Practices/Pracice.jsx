import { useState, useReducer } from "react";
import { MdUpdateDisabled, MdDeleteOutline } from "react-icons/md";
import styles from "./todo.module.css";
import {useParams} from 'react-router-dom'


export default function Practice() {
  const [task, setTask] = useState(["gaming", "playing"]);
  const [input, setInput] = useState("");
  const [amount, setAmount] = useState(0);
 


  const {id}=useParams()

  // -------- FIXED REDUCER ----------
  function reducer(state, action) {
    switch (action.type) {
      case "increase":
        return { ...state, balance: state.balance + action.payload };

      case "decrease":
        return { ...state, balance: state.balance - action.payload };

      default:
        return state;
    }
  }

  const [state, dispatch] = useReducer(reducer, { balance: 0 });

  function handleChange(e) {
    setInput(e.target.value);
  }

  function addTodo(e) {
    e.preventDefault();
    if (!input.trim()) return;
    setTask([...task, input]);
    setInput("");
  }

  function handleDelete(index) {
    if (window.confirm("Delete this item?")) {
      const filtered = task.filter((_, i) => i !== index);
      setTask(filtered);
    }
  }

  function Deletetodo(item){
    window.comfirm("are you sure you wnant to delet")
    const filteredITem=task.filter((item,index)=>item!==item.id)
  }

  function reducer(){
    if(action==='increament'){
        return {...state,balance:state.balance+action.Number(amount)}
    }
  }

  

  return (
    <div>
      <div className={styles.todContainer}>
        <h3>To do app</h3>

        <div className={styles.inptContainer}>
          <input
            type="text"
            value={input}
            placeholder="Enter your task here"
            className={styles.inputData}
            onChange={handleChange}
          />
          <button onClick={addTodo} className={styles.todoBtn}>
            Add Task
          </button>
        </div>

        <div className={styles.listContainer}>
          {task.map((item, index) => (
            <div className={styles.itemContainer} key={index}>
              {item}

              <button className={styles.update} onClick={() => updateTodo(index)}>
                <MdUpdateDisabled />
              </button>

              <button className={styles.delete} onClick={() => Deletetodo(item)}>
                <MdDeleteOutline />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* ---- BANK SECTION ---- */}
      <div style={{ color: "white", backgroundColor: "red", marginTop: "20px" }}>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
        />

        <h3>Balance{id}: {state.balance}</h3>

        <button onClick={() => dispatch({ type: "increase", payload: Number(amount)})}>
          Deposit
        </button>

        <button onClick={() => dispatch({ type: "decrease", payload: Number(amount)})}>
          Withdraw
        </button>
      </div>
    </div>
  );
}
