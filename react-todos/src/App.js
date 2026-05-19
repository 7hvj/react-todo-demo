import React,{useState} from 'react';

import './App.css';
import TodoRowItm from './components/TodoRowItm';
import TodoTable from './components/TodoTable';

function App() {

  const [todoList, setTodoList] = useState( [
    { rowNumber: 1, rowDescription: "Feed Dog", rowAssigned: "Alice"},
    { rowNumber: 2, rowDescription: "Wash Dishes", rowAssigned: "Bob"},
    { rowNumber: 3, rowDescription: "Do Laundry", rowAssigned: "Charlie"},
    { rowNumber: 4, rowDescription: "Take out Trash", rowAssigned: "David"}
  ])
  const addTodo = () => {
    if(todoList.length > 0){
      const newTodo = { rowNumber: todoList.length + 1, rowDescription: "New Todo", rowAssigned: "Unassigned"};
      setTodoList(todoList=>[...todoList, newTodo]);
      console.log(todoList);
    }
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
        </div>
      </div>
    </div>
  );
}

export default App;
