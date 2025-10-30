import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Navbar } from "./components/Navbar/Navbar";
import StudentList from './pages/StudentList/StudentList';
import StudentForm from './pages/StudentForm/StudentForm';
import StudentDetails from './pages/StudentDetails/StudentDetails';
import StudentCard from "./components/StudentCard/StudentCard";

function App() {
  return (
   <BrowserRouter>
      <Navbar />
      <Routes>
         <Route path="/" element={<StudentList />} />
        <Route path="/students/new" element={<StudentForm />} />
        <Route path="/students/:id/edit" element={<StudentForm />} />
        <Route path="/students/:id" element={<StudentDetails />} />
      </Routes>
   </BrowserRouter>
  );
}

export default App;
