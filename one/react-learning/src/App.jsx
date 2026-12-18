// import Navbar from "./components/Navbar";
// import TaskCard from "./components/TaskCard";

// // function App(){
// //   return(
// //     <div>
// //     <h1>Lorem, ipsum. </h1>
// //     <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cupiditate voluptatum repudiandae officia modi, nam qui, odio sit dolores officiis facilis hic quae velit.</p>
// //     </div>
// //   );
// // }

// // function App(){
// //   return(
// //     <div>
// //       <Navbar />
// //       <h1>welcome</h1>
// //     </div>
// //   );
// // }
// // export default App;

// // function App(){
// //   return(
// //     <div>
// //       <h1>My task</h1>
// //       <TaskCard
// //       title = "Learn React"
// //       description = "Understanding React fundamentals" />
// //       <TaskCard
// //       title = "practive JS"
// //       description = "Understanding JS" />
// //     </div>
// //   );
// // }
// // export default App;

const tasks = [{
  id : 1,
  title : "learn laptop",
  description : "understanding react fundamentals",
  completed : true
},
{
  id : 2,
  title : "practice laptop",
  description : "Lorem ipsum dolor sit amet.",  
  completed : false
}];

// function App(){
//   return(
//     <div>
//       <Navbar />
//       <h1> This is my Heading</h1>
//       {tasks.map((task) => (
//         <TaskCard
//         key = {task.id}
//         title={task.title}
//         description={task.description}
//         completed={task.completed}  />
//       ))}
//     </div>
//   );
// }

// function handleClick() {
//   alert("Button clicked!");
// }

// function App(){
//   return(
//     <div>
//       <h1>React events</h1>
//       <button onClick={handleClick}>
//         click me
//       </button>
//     </div>
//   );
// }

import {useState} from "react";
// function App(){
//   const[count,setcount] = useState(0);
//   function increaseCount(){
//     setcount(count + 1);
//   }
//   return(
//     <div>
//       <h1>Count : {count}</h1>
//       <button onClick={increaseCount}>
//         increase
//       </button>
//     </div>
//   )
// }

// function App(){
//   const[tasks, settasks] = useState([
//     {id : 1 , title : "learning 12"},
//     {id : 2 , title : "some title "}]
//   )
//   function addtask(){
//     const newtask = {
//       id : 3,
//       title : "Nothing new"
//     }
//     settasks([...tasks,newtask]); // ... spreading operations is used to copy that existing elements
//   }
//   function deletetask(id){
//     settasks(prevtask => prevtask.filter(task => task.id !== 3  ));
//   }
//   return(
//   <div>
//     <button onClick={addtask}>
//       add task
//     </button>
//     {tasks.map((task) => (
//       <TaskCard 
//       key={task.id}
//       title={task.title} />
//     ))}    
//     <button onClick={deletetask}>
//       delete task
//     </button>
//   </div>);
// }
// export default App;

// function App(){
//   const[title, setTitle] = useState("Title");
//   return(
//     <div>
//       <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Ente title"/>
//       <p>You entered : {title}</p>
//     </div>
//   );
// }
// export default App;

function App(){
  const[title,setTitle] = useState("");
  function handleSubmit(e){
    e.preventDefault();
    console.log(title);
    setTitle("");
  }
  return(
    <div>
      <form onSubmit={handleSubmit}>
        <input type="text" value = {title} onChange={(e) => setTitle(e.target.value)} placeholder="enter task" />
        <button type="submit">
          add task
        </button>
      </form>
    </div>
  )
}

export default App;