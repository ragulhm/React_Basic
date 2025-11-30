import React,{useState} from 'react'

const Feedback = () => {

 const [name,setName] = useState("");
 const [message,setMessage] = useState("");
 const [SubmittedFeedback,setSubmittedFeedback] = 
 useState(null);


 const handleNameChange =(e) => {
    setName(e.target.value);
 };
 const handleMessageChange = (e) =>{
    setMessage(e.target.value);

 };

 const handleSubmit = (e) => {
    e.preventDefault();
    if (!name ||  !message){
        alert("Please fill on the both form ");
        return;

    }
 }

 return(
    <div style={{ maxWidth:"500px" , margin: "auto", padding: "20px"    }}>
          <h2>FeedBack Project </h2>
        <form  onSubmit={handleSubmit}>
            <div>
                <label>
                    <input type="text" value={name}onChange={handleNameChange} />
                </label>
            </div>
            <br />
            <div>
                <label>
                   <textarea  rows="4" value={Message}onChange={handleMessageChange} />
                </label>
            </div>
            <button type='submit'>submit Feedback</button>
        </form>
    </div>
 )

}

export default Feedback;
