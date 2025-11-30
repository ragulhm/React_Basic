import React,{useState} from "react";


const Multleinput = () => {
    const [Name,setName] = useState("");
    const [Email,setEmail] = useState("");
    const [Password,setPassword] = useState("");
    const [Age,setAge] = useState("");

    const handleNameChange = (e) => {
        setName(e.target.value);
    };
    const handleEmailChange = (e) => {
        setEmail(e.target.value);
    };
    const handlePasswordChange = (e) => {
        setPassword(e.target.value);
    };
    const handleAgeChange = (e) => {
        setAge(e.target.value);
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission logic here
        const formData = {
            Name,
            Email,
            Password,
            Age
        };
        console.log(formData);
    };

    return (
        <form onSubmit ={handleSubmit}>
            <h2>React Form with multiple input types</h2>
         <div>
            <label>
                Name:
                <input type = "text" value={Name} onChange={handleNameChange} />
            </label>

            <br />

         </div>

         <br />
        <div>
            <label>
                Email:
                <input type = "email" />
            </label>
         </div>

           <br />   
         <div>

            
            <label>
                Password:
                <input type = "password" />
            </label>
         </div>
        
         <div>

            <br />
            <label>
                Age:
                <input type = "number" />
            </label>


         </div>

         <div>

            <br />
            <label>

                <button type="submit">Submit</button>
            </label>
         </div>




        </form>        
    )
    
 };

export default Multleinput;
    