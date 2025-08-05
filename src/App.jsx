import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Register from './Components/Register';
import Header from './Components/Header';
import Login from './Components/Login';
import AdminDashBoard from './Components/AdminDashBoard';
import UserDashBoard from './Components/UserDashBoard';
import { useState } from 'react';
import AddCategory from './Components/AddCategory';
import AddSubject from './Components/AddSubject';
import AllSubjects from './Components/AllSubjects';
import AddChapter from './Components/AddChapter';
import AllChapters from './Components/AllChapters';
import PurchaseVideo from './Components/PurchaseVideo';
import EditChapter from './Components/EditChapter';

function App() {
  const [role, setRole] = useState(localStorage.getItem('role') || '');
  return (
    <>
      <BrowserRouter>
        <Header role={role} setRole={setRole} />
        <Routes>
          <Route path="/" element={<Login setRole={setRole} />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin" element={<AdminDashBoard />} />
          <Route path="/user" element={<UserDashBoard />} />
          <Route path="/addCategory" element={<AddCategory />} />
          <Route path="/addSubject" element={<AddSubject />} />
          <Route path="/allSubject" element={<AllSubjects />} />
          <Route path="/addChapter" element={<AddChapter />} />
          <Route path="/fetchChapter/:id" element={<AllChapters />} />
         <Route path="/Purchase/:subjectId" element={<PurchaseVideo />} />
          <Route path="/edit-chapter/:id" element={<EditChapter />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
