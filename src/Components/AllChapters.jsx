// import React, {useEffect,useState} from "react";
// import { useParams } from "react-router-dom";
// import axios from "axios";
// import './AllChapters.css';

// function AllChapters() {
//     const { id } = useParams();
//     const [chapters, setChapters] = useState([]);
//     //console.log(id);
//     useEffect(() => {
//         axios.get(`hhttps://lms-backend-7xz6.onrender.com/api/fetchChapter/${id}`)
//             .then(res=> setChapters(res.data))
//             .catch(err => console.error("Error fetching chapters:", err));
//     }, [id]);
//     return (
//         <div className="chapter-grid-container">
//             <h1>Chapter</h1>
//             <div className="chapter-grid">
//                 {chapters.map((chapter) => (
//                     <div className="chapter-card" key={chapter._id}>
//                         <video
//                         className="chapter-video"
//                         poster={`hhttps://lms-backend-7xz6.onrender.com/uploads/thumbnail/${chapter.ChapterThumbnail}`}
//                         src={`hhttps://lms-backend-7xz6.onrender.com/uploads/video/${chapter.ChapterVideo}`}
//                         controls
//                         onMouseOver={e => e.target.play()}
//                         onMouseOut={e => e.target.pause()}
//                         onClick={e => e.target.paused ? e.target.play() : e.target.pause()}
//                         />
//                         <h2>{chapter.ChapterName}</h2>
//                         <p>{chapter.ChapterDescription}</p>
//                     </div>
//                 ))}
//             </div>
//         </div>
//     );
// }

// export default AllChapters;





import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import './AllChapters.css';

function AllChapters() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [chapters, setChapters] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        axios.get(`hhttps://lms-backend-7xz6.onrender.com/api/fetchChapter/${id}`)
            .then(res => {
                setChapters(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Error fetching chapters:", err);
                setError("Failed to load chapters.");
                setLoading(false);
            });
    }, [id]);

    const handleDelete = async (chapterId) => {
        if (window.confirm("Are you sure you want to delete this chapter?")) {
            try {
                await axios.delete(`hhttps://lms-backend-7xz6.onrender.com/api/deleteChapter/${chapterId}`);
                setChapters(prev => prev.filter(ch => ch._id !== chapterId));
            } catch (err) {
                console.error("Failed to delete chapter:", err);
                alert("Error deleting chapter.");
            }
        }
    };

    const handleEdit = (chapterId) => {
        navigate(`/edit-chapter/${chapterId}`);
    };

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

    return (
        <div className="chapter-grid-container">
            <h1>Chapters</h1>
            <div className="chapter-grid">
                {chapters.map((chapter) => (
                    <div className="chapter-card" key={chapter._id}>
                        <video
                            className="chapter-video"
                            poster={`hhttps://lms-backend-7xz6.onrender.com/uploads/thumbnail/${chapter.ChapterThumbnail}`}
                            src={`hhttps://lms-backend-7xz6.onrender.com/uploads/video/${chapter.ChapterVideo}`}
                            controls
                            onMouseOver={e => e.target.play()}
                            onMouseOut={e => e.target.pause()}
                            onClick={e => e.target.paused ? e.target.play() : e.target.pause()}
                        />
                        <h2>{chapter.ChapterName}</h2>
                        <p>{chapter.ChapterDescription}</p>
                        <div className="chapter-actions">
                            <button onClick={() => handleEdit(chapter._id)}>Edit</button>
                            <button onClick={() => handleDelete(chapter._id)}>Delete</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default AllChapters;
