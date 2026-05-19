import React,{useState} from 'react';

import './App.css';
import TodoRowItm from './components/TodoRowItm';
import TodoTable from './components/TodoTable';
import NewTodoForm from './components/NewTodoForm';

function App() {

  const [todoList, setTodoList] = useState( [
    { rowNumber: 1, rowDescription: "Feed Dog", rowAssigned: "Alice"},
    { rowNumber: 2, rowDescription: "Wash Dishes", rowAssigned: "Bob"},
    { rowNumber: 3, rowDescription: "Do Laundry", rowAssigned: "Charlie"},
    { rowNumber: 4, rowDescription: "Take out Trash", rowAssigned: "David"}
  ])
  const addTodo = (description, assigned) => {
    let rowNumber = 0;
    if(todoList.length > 0){
      rowNumber = todoList[todoList.length-1].rowNumber + 1;
    }else{
      rowNumber = 1;
    }
    const newTodo = {rowNumber : rowNumber, rowDescription: description, rowAssigned: assigned};
    setTodoList(todoList=>[...todoList, newTodo]);

  }
  return (
    <div className='mt-5 container'>
      <div className='card'>
        <div className="card-header">Your Todo's</div>
        <div className="card-body">
          <TodoTable todos = {todoList} />
          <button className="btn btn-primary" onClick={addTodo}>
            Add New Todo
          </button>
          <NewTodoForm addTodo={addTodo} />
        </div>
      </div>
    </div>
  );
}

export default App;
