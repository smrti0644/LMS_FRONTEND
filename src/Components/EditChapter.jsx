import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './EditChapter.css'; // Optional CSS for styling

function EditChapter() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [chapterData, setChapterData] = useState({
        ChapterName: '',
        ChapterDescription: '',
        ChapterVideo: '',
        ChapterThumbnail: '',
    });

    const [videoFile, setVideoFile] = useState(null);
    const [thumbnailFile, setThumbnailFile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch existing chapter data
    useEffect(() => {
        axios.get(`https://lms-backend-7xz6.onrender.com/api/getChapterById/${id}`)
            .then(res => {
                setChapterData(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch chapter:", err);
                setError("Failed to load chapter.");
                setLoading(false);
            });
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setChapterData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("ChapterName", chapterData.ChapterName);
        formData.append("ChapterDescription", chapterData.ChapterDescription);
        if (videoFile) formData.append("ChapterVideo", videoFile);
        if (thumbnailFile) formData.append("ChapterThumbnail", thumbnailFile);

        try {
            await axios.put(`https://lms-backend-7xz6.onrender.com/api/updateChapter/${id}`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
            alert("Chapter updated successfully.");
            navigate("/all-chapters"); // Update route if needed
        } catch (err) {
            console.error("Update failed:", err);
            alert("Error updating chapter.");
        }
    };

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

    return (
        <div className="edit-chapter-container">
            <h1>Edit Chapter</h1>
            <form onSubmit={handleSubmit} className="edit-chapter-form">
                <div>
                    <label>Chapter Name:</label>
                    <input
                        type="text"
                        name="ChapterName"
                        value={chapterData.ChapterName}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label>Chapter Description:</label>
                    <textarea
                        name="ChapterDescription"
                        value={chapterData.ChapterDescription}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label>New Video (optional):</label>
                    <input
                        type="file"
                        accept="video/*"
                        onChange={e => setVideoFile(e.target.files[0])}
                    />
                    {chapterData.ChapterVideo && (
                        <video
                            width="300"
                            controls
                            src={`https://lms-backend-7xz6.onrender.com/uploads/video/${chapterData.ChapterVideo}`}
                        />
                    )}
                </div>

                <div>
                    <label>New Thumbnail (optional):</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={e => setThumbnailFile(e.target.files[0])}
                    />
                    {chapterData.ChapterThumbnail && (
                        <img
                            src={`https://lms-backend-7xz6.onrender.com/uploads/thumbnail/${chapterData.ChapterThumbnail}`}
                            alt="Chapter Thumbnail"
                            width="200"
                        />
                    )}
                </div>

                <button type="submit">Update Chapter</button>
            </form>
        </div>
    );
}

export default EditChapter;
