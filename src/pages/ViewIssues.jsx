import { useEffect, useState } from "react";

export default function ViewIssues() {
  const [issues, setIssues] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({ title: "", description: "", category: "" });

  // Fetch all issues
  useEffect(() => {
    fetchIssues();
  }, []);

  const fetchIssues = async () => {
    const res = await fetch("http://localhost:5000/api/issues");
    const data = await res.json();
    setIssues(data);
  };

  // Delete issue
  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/api/issues/${id}`, { method: "DELETE" });
    fetchIssues(); // refresh list
  };

  // Start editing
  const startEdit = (issue) => {
    setEditingId(issue._id);
    setEditData({
      title: issue.title,
      description: issue.description,
      category: issue.category,
    });
  };

  // Save edited issue
  const handleUpdate = async (id) => {
    await fetch(`http://localhost:5000/api/issues/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editData),
    });
    setEditingId(null);
    fetchIssues();
  };

  return (
    <div className="container">
      <h2>All Reported Issues</h2>

      {issues.length === 0 && <p>No issues reported yet.</p>}

      <div className="issues-list">
        {issues.map((issue) => (
          <div key={issue._id} className="issue-card">
            {editingId === issue._id ? (
              <>
                <input
                  value={editData.title}
                  onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                  placeholder="Title"
                />
                <textarea
                  value={editData.description}
                  onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                />
                <input
                  value={editData.category}
                  onChange={(e) => setEditData({ ...editData, category: e.target.value })}
                  placeholder="Category"
                />
                <button onClick={() => handleUpdate(issue._id)}>Save</button>
                <button onClick={() => setEditingId(null)}>Cancel</button>
              </>
            ) : (
              <>
                <h3>{issue.title}</h3>
                <p>{issue.description}</p>
                <span className="category">Category: {issue.category}</span>
                <div className="buttons">
                  <button onClick={() => startEdit(issue)}>Edit</button>
                  <button onClick={() => handleDelete(issue._id)}>Delete</button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
