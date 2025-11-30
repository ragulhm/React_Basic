import React,{useState} from "react";

const App = () =>{
  const [name , setName ]= useState("");
  function handleSubmit(e){

    e.preventDefault();
    console.log(e);
  }
  return (
    <div>
      <h1>Forms demo</h1>
      <h2>You Type: {name}</h2>
      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input onChange={(e) => setName(e.target.value)} value={name} type ="text"/>
        <button>Submit</button>
      </form>
    </div>
  )
};

export default App;
