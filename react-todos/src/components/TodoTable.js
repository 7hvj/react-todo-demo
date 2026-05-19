import TodoRowItm from "./TodoRowItm";

function TodoTable(props) {
    return(
            <table className="table table-hover">
            <thead>
              <tr>
                <th scope='col'>#</th>
                <th scope='col'>Description</th>
                <th scope='col'>Assigned</th>
              </tr>
            </thead>
            <tbody>
              {
                props.todos.map(todp=>(
                  <TodoRowItm rowNumber={todp.rowNumber} rowDescription={todp.rowDescription} rowAssigned={todp.rowAssigned} />
                ))
              }
            </tbody>
          </table>
    )
}

export default TodoTable;