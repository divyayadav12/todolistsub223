// import React  from 'react'
// import axios from 'axios'

// function Create() {
//   const [task,setTask]=useState()
//   const handleAdd = () => {
// axios.post('http://localhost:3001/add',{task: task})
// .then(result => console.log(result))
// .catch(err => console.log(err))
//   }
//   return (
//     <div className='create_form'>
//       <input type="text"  placeholder='Enter Task' onChange={(e)=>setTask(e.target.value)}/>
//       <button type="button" onClick={handleAdd}   >Add</button>
//     </div>
//   )
// }


// export default Create

// import React, {useState} from 'react'

// export default function Create() {
// const [task,setTask]= useState()
//   const handleAdd = () =>{

//   }
//   return (
//     <div className='create_from'>
//       <input type="text" name="" id="" placeholder='Enter task' />
//       <button type="button" onClick={handleAdd}  >add</button>
//     </div>
//   )
// }
//  export default Create 
// import React, { useState } from 'react';
// import axios from 'axios'

// function Create() {
//   const [task, setTask] = useState('');
// const handleAdd = () =>{
//   axios.post('http://localhost:3001/add',{task:task})
//   .then(result=>console.log(result))
//   .catch(err => console.log(err))
// }
   

//   return (
//     <div className='create_form'>
//       <input
//         type="text"
//         placeholder='Enter task'
//         value={task}
//         onChange={(e) => setTask(e.target.value)}
//       />
//       <button type="button" onClick={handleAdd}>Add</button>
//     </div>
//   );
// }

// export default Create;
 import React, { useState } from 'react';
import axios from 'axios';

function Create({ onAdd }) { // onAdd is optional, used to refresh list
  const [task, setTask] = useState('');

  const handleAdd = () => {
    if (!task.trim()) return; // Prevent empty submission

    axios.post('http://localhost:3001/add', { task :task })
      .then(result => {
         location.reload()
        
        
        // Refresh the task list in Home
      })
      .catch(err => console.log(err));
  };

  return (
    <div className='create_form'>
      <input
        type="text"
        placeholder='Enter task'
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button type="button" onClick={handleAdd}>Add</button>
    </div>
  );
}

export default Create;
 