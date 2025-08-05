import { useState, useEffect } from "react";
import axios from "axios";
import "./AddCategory.css";

function AddCategory() {
  const [category, setCategory] = useState("");
  const [message, setMessage] = useState("");
  const [categories, setCategories] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  const fetchCategories = () => {
    axios.get("https://lms-backend-7xz6.onrender.com/api/fetchCategory")
      .then(res => {
        console.log("Fetched categories:", res.data);
        setCategories(res.data || []);
      })
      .catch(err => {
        console.error(err);
        setMessage('Failed to fetch categories');
      });
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const resetForm = () => {
    setCategory("");
    setIsEditing(false);
    setEditId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!category.trim()) {
      setMessage("Category name cannot be empty.");
      return;
    }

    if (isEditing) {
      axios.put(`https://lms-backend-7xz6.onrender.com/api/updateCategory/${editId}`, { categoryName: category })
        .then(() => {
          setMessage("✅ Category updated successfully!");
          resetForm();
          fetchCategories();
        })
        .catch(() => setMessage("❌ Failed to update category."));
    } else {
      axios.post("https://lms-backend-7xz6.onrender.com/api/addCategory", { categoryName: category })
        .then(res => {
          setMessage(res.data.message);
          resetForm();
          fetchCategories();
        })
        .catch(() => setMessage("❌ Something went wrong."));
    }
  };

  const handleEdit = (id) => {
    axios.get(`https://lms-backend-7xz6.onrender.com/api/singleCategory/${id}`)
      .then((res) => {
        const data = res.data;
        setCategory(data.categoryName);
        setEditId(id);
        setIsEditing(true);
      })
      .catch((err) => {
        console.error(err);
        setMessage("Failed to fetch category.");
      });
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this category?");
    if (!confirmed) return;

    axios.delete(`https://lms-backend-7xz6.onrender.com/api/deleteCategory/${id}`)
      .then(() => {
        setMessage("🗑 Category deleted.");
        fetchCategories();
      })
      .catch((err) => {
        setMessage(err.response?.data?.message || "❌ Failed to delete category.");
      });
  };

  return (
    <div style={styles.page}>
      <form style={styles.form} onSubmit={handleSubmit}>
        <h2 style={styles.heading}>{isEditing ? "Update Category" : "Add Category"}</h2>
        <input
          type="text"
          placeholder="Enter Category Name"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
          style={styles.input}
        />
        <input
          type="submit"
          value={isEditing ? "Update" : "Add Category"}
          style={styles.button}
        />
        {isEditing && (
          <button
            type="button"
            style={{ ...styles.button, backgroundColor: "#aaa" }}
            onClick={resetForm}
          >
            Cancel Edit
          </button>
        )}
        {message && <p style={styles.message}>{message}</p>}
      </form>

      <div style={styles.tableSection}>
        <h3 style={styles.heading}>Category List</h3>
        {Array.isArray(categories) && categories.length === 0 ? (
          <p>No categories found</p>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Name</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((cat) => (
                <tr key={cat._id}>
                  <td style={styles.td}>{cat.categoryName}</td>
                  <td style={styles.td}>
                    <button
                      style={styles.actionBtn}
                      onClick={() => handleEdit(cat._id)}
                    >
                      ✏ Edit
                    </button>
                    <button
                      style={styles.actionBtn}
                      onClick={() => handleDelete(cat._id)}
                    >
                      🗑 Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    maxWidth: "800px",
    margin: "40px auto",
    padding: "20px",
    fontFamily: "Segoe UI, sans-serif",
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    boxShadow: "0 8px 20px rgba(0, 0, 0, 0.1)"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    marginBottom: "30px"
  },
  heading: {
    marginBottom: "10px",
    color: "#00796b"
  },
  input: {
    padding: "12px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "2px solid #26c6da"
  },
  button: {
    padding: "12px",
    backgroundColor: "#26c6da",
    color: "white",
    fontWeight: "bold",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "background-color 0.3s ease"
  },
  message: {
    padding: "10px",
    backgroundColor: "#e0f2f1",
    borderLeft: "4px solid #00796b",
    borderRadius: "6px",
    color: "#00796b"
  },
  tableSection: {
    marginTop: "20px"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse"
  },
  th: {
    backgroundColor: "#0097a7",
    color: "#fff",
    padding: "12px",
    border: "1px solid #ccc"
  },
  td: {
    padding: "12px",
    textAlign: "center",
    border: "1px solid #ccc"
  },
  actionBtn: {
    margin: "0 5px",
    padding: "8px 12px",
    backgroundColor: "#e0f2f1",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold"
  }
};

export default AddCategory;
