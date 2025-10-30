import React, { useEffect, useState } from "react";
import './StudentForm.css';
import { useNavigate, useParams } from "react-router-dom";
import api from "../../api/Api";

const StudentForm = () => {
    const {id} = useParams();
    const navigate = useNavigate();
    const [form,setForms] = useState({name:"",age: "",grade:""})
    const [errors,setErrors] =useState({});

    useEffect(() => {
        if(id){
            api.get(`/students/${id}`).then(res => setForms(res.data));
        }
    },[id])

    const handleSubmit = async(e) => {
        e.preventDefault();

        try{
            if(id) await api.put(`/students/${id}`, form)
                else await api.post(`/students`,form);
            navigate("/");
        }catch(err){
            if(err.response?.status === 400 ) setErrors(err.response.data)
        }
    }   
    return (
        <div className="form-container">
                <h2>{id ? "Edit Student" : "Add New Student"}</h2>
                <form
                    onSubmit={handleSubmit}
                >
                    <label>Name</label>
                    <input
                        value={form.name}
                        onChange={(e) => setForms({...form,name:e.target.value})}
                    />
                    {errors.name && <p className="error">{errors.name}</p>}
                    
                    <label>Age</label>
                    <input
                        value={form.age}
                        onChange={(e) => setForms({...form,age:e.target.value})}
                    />
                    {errors.age && <p className="error">{errors.age}</p>}

                    <label>Grade</label>
                    <input 
                        value={form.grade}
                        onChange={(e) => setForms({...form,grade:e.target.value})}
                    />
                   {errors.grade && <p className="error">{errors.grade}</p>}
                    <button type="submit">{id ? "Update" : "Create"}</button>
                </form>
        </div>
    )
}
export default StudentForm;