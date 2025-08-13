// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import Create from './Create';
// import { BsCircleFill, BsFillTrashFill } from 'react-icons/bs';

// function Home() {
//   const [todos, setTodos] = useState([]);
//   const fetchTodos = () => {
//     axios.get('http://localhost:3001/get')
//     .then(result => setTodos(result.data))
//     .catch(err => console.log(err))
//   };

// // useEffect(()=>{
// //   axios.get('http://localhost:3000/get')
// //   .then(result => setTodos(result.data))
// //   .catch(err => console.log(err))
// // })

//  const handleEdit = (id) => {
//   axios.put(`http://localhost:3001/update/${id}`)
//      .then(result =>  {
//       location.reload()
//      })
//      .catch(err => console.log(err))
// };

// const handleDelete=(id)=>{
//   axios.delete('http://localhost:3001/delete'+id)
//   .then(result=>{
//     location.reload()
//   })
//   .catch(err => console.log(err))
// }

// //  Fetch todos on component mount
//   useEffect(() => {
//     fetchTodos();
//   }, []);

//   return (
//     <div className='home'>
//       <h1>Todo List</h1>

//       <Create />
//       <br />

//       {todos.length === 0 ? (
//         <div><h2>No Record</h2></div>
//       ) : (
//         todos.map(todo => (
//           <div className='task'  >
//             <div className='checkbox' onClick={() => handleEdit(todo._id)}>
//               {todo.done ?
//               <BsFillCheckCircleFill className='icon' ></BsFillCheckCircleFill>
//               :   <BsCircleFill className='icon' />
//              }
//               <p className={todo.done? "line_through" :""}>{todo.task}</p>
//             </div>
//             <div>
//               <span>
//                 <BsFillTrashFill className='icon' 
//                 onClick={()=>handleDelete(todo.id)} />
//               </span>
//             </div>
//           </div>
//         ))
//       )}
//     </div>
//   );
// }

// export default Home;
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Create from './Create';
import { BsCircleFill, BsFillCheckCircleFill, BsFillTrashFill } from 'react-icons/bs';

function Home() {
  const [todos, setTodos] = useState([]);

  const fetchTodos = () => {
    axios.get('http://localhost:3001/get')
      .then(result => setTodos(result.data))
      .catch(err => console.log(err));
  };

  const handleEdit = (id) => {
    axios.put(`http://localhost:3001/update/${id}`)
      .then(() => fetchTodos())
      .catch(err => console.log(err));
  };

  const handleDelete = (id) => {
    axios.delete(`http://localhost:3001/delete/${id}`)
      .then(() => fetchTodos())
      .catch(err => console.log(err));
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <div className='home'>
      <h1>Todo List</h1>

      <Create refreshTodos={fetchTodos} />
      <br />

      {todos.length === 0 ? (
        <div><h2>No Record</h2></div>
      ) : (
        todos.map(todo => (
          <div className='task' key={todo._id}>
            <div className='checkbox' onClick={() => handleEdit(todo._id)}>
              {todo.complete ? (
                <BsFillCheckCircleFill className='icon' />
              ) : (
                <BsCircleFill className='icon' />
              )}
              <p className={todo.complete ? 'line_through' : ''}>{todo.task}</p>
            </div>
            <div>
              <span>
                <BsFillTrashFill className='icon' onClick={() => handleDelete(todo._id)} />
              </span>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Home;
