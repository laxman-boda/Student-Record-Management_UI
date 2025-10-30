import React, { useEffect, useState } from "react";
import './StudentList.css';
import StudentCard from '../../components/StudentCard/StudentCard';
import api from '../../api/Api';

const StudentList = () => {

    const [students, setStudents] = useState([]);
    const [page,setPage] = useState("");
    const [search, setSearch] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    const fetchStudents = async() => {
        const res = await api.get("/students");
        console.log(res.data.content)
        setStudents(res.data.content);
        setTotalPages(res.data.totalPages);
    }
    useEffect(() => {
        fetchStudents();
    },[])
    return (
       <div className="student-list">
            <h2>Student Records</h2>
            <div className="search-bar">
                <input
                    type="text"
                    placeholder="🔍 Search by name or grade"
                    value={search}
                    onChange={(e) =>  {setSearch(e.target.value); setPage(0) }}
                />
            </div>
            <div className="card-container">
                {students.map((s) => (
                    <StudentCard key={s.id} student={s} refresh={fetchStudents} /> 
                ))}
            </div>
            <div className="pagination">
                <button disabled={page === 0} onClick={() => setPage(page - 1)}>Prev</button>
                <span> Page {page + 1} of {totalPages}</span>
                <button disabled={page + 1 === totalPages} onClick={() => setPage(page + 1)}>Next</button>
            </div>
       </div>
    )
}

export default StudentList;