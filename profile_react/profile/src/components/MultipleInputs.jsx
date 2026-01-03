import React, {useState} from "react";

const MultipleInputs = () => {
    const [formData , setFormData] = useState({
        name : "",
        email: "",
        password:"",
        age:"",
        comments:"",
    });

    //! general change handler 
    const handleChange = (e) => {
        const {name, type, value, checked} = e.target;

        setFormData((prevData) => {
            return {
                ...prevData,
                [name]: type === "checkbox" ? checked : value,
            };
        });
    };

    // handlesubmit

    const handleSubmit = (e) => {

        e.preventDefault();

        console.log(formData);
    };

    return(
        <form onSubmit = {handleSubmit}>
        <h2>React Form with multile input types </h2>
        <div>
            <label>
                Name:
                <input
                name="name"
                value={formData.name}
                type="text"
                onChange={handleChange}
                />

            </label>
        </div>
        <br />
        <div>
            <label>
                email:
                <input
                name="email"
                value={formData.email}
                type="email"
                onChange={handleChange}
                />

            </label>
        </div>
        <br />
        <div>
            <label>
                password:
                <input
                name="password"
                value={formData.password}
                type="password"
                onChange={handleChange}
                />

            </label>
        </div>
        <br />
        <div>
            <label>
                age:
                <input
                name="age"
                value={formData.age}
                type="number"
                onChange={handleChange}
                />

            </label>
        </div>

        </form>
    );
}; 

export default MultipleInputs ;