import { useEffect, useRef,useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './UserDashBoard.css'; // Import scoped styles

function UserDashBoard() {
    const navigate = useNavigate();
    const hasRedirected = useRef(false);
    const [subject, setSubject] = useState([]);

    useEffect(() => {
        const role = localStorage.getItem('role');
        if ((!role || role !== 'user') && !hasRedirected.current) {
            hasRedirected.current = true;
            alert('You do not have permission to access this page');
            navigate('/login');
        }else {
            fetchSubjects();
        }
    }, [navigate]);
    const fetchSubjects = async () => {
        try {
            const res = await axios.get('https://lms-backend-7xz6.onrender.com/api/fetchSubject');
            setSubject(res.data);
        } catch (err) {
            console.error('Failed to load subjects:', err);
        }
    };

    const handleShowvideo = (subjectId) => {
        //Ideallly, check from backend if this subject is purchased
        alert("Please purchase the video to access it");
    };

    const handlePurchase = (subjectId, price) => {
        navigate(`/purchase/${subjectId}/${price}`);
    };

    return (
        <div className="user-dashboard">
            <h2>Available Tutorials</h2>
            <div className="subject-grid">
                {subject.map((subj) => (
                    <div key={subj._id} className="subject-card">
                        <img src={`https://lms-backend-7xz6.onrender.com/subject/${subj.thumbnail}`} alt={subj.subjectName} />
                        <h3>{subj.subjectName}</h3>
                        <p>{subj.description}</p>
                        <p>Price:{subj.price} Rs</p>
                        <div className="subject-actions">
                            <button onClick={() => handleShowvideo(subj._id)}>Show Videos</button>
                            <button onClick={() => handlePurchase(subj._id, subj.price)}>Purchase</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default UserDashBoard;
