import { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import axios from "axios";
import remarkBreaks from "remark-breaks";
import remarkGfm from "remark-gfm";

function App() {
  const [text, setText] = useState("");
  const [notes, setNotes] = useState([]);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");

  const fetchNotes = async () => {
    const res = await axios.get("http://localhost:5000/notes");
    setNotes(res.data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const saveNote = async () => {
    if (editId) {
      await axios.put(`http://localhost:5000/notes/${editId}`, {
        content: text,
      });
      setEditId(null);
    } else {
      await axios.post("http://localhost:5000/notes", {
        content: text,
      });
    }
    setText("");
    fetchNotes();
  };

  const deleteNote = async (id) => {
    await axios.delete(`http://localhost:5000/notes/${id}`);
    fetchNotes();
  };

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "Arial" }}>

      {/* Editor */}
      <div style={{ width: "33%", padding: "10px", background: "#f4f4f4" }}>
        <h3>✍️ Editor</h3>
        <textarea
          style={{
            width: "100%",
            height: "90%",
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc"
          }}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>

      {/* Preview */}
      <div style={{ width: "33%", padding: "10px", background: "#ffffff" }}>
        <h3>👀 Preview</h3>
        <div style={{
          border: "1px solid #ddd",
          padding: "10px",
          borderRadius: "8px",
          height: "90%",
          overflowY: "auto"
        }}>
          <ReactMarkdown remarkPlugins={[remarkGfm, remarkBreaks]}>
              {text}
          </ReactMarkdown>
        </div>
      </div>

      {/* Notes */}
      <div style={{ width: "33%", padding: "10px", background: "#1e1e1e", color: "white" }}>
        <h3>📝 Notes</h3>

        {/* Search */}
        <input
          type="text"
          placeholder="🔍 Search notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "100%",
            padding: "8px",
            marginBottom: "10px",
            borderRadius: "6px",
            border: "none"
          }}
        />

        {/* Save Button */}
        <button
          onClick={saveNote}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
            background: "#4CAF50",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer"
          }}
        >
          {editId ? "Update Note" : "Save Note"}
        </button>

        {/* Notes List */}
        <div style={{ maxHeight: "75%", overflowY: "auto" }}>
          {notes
            .filter((note) =>
              note.content.toLowerCase().includes(search.toLowerCase())
            )
            .map((note) => (
              <div
                key={note.id}
                style={{
                  background: "#2c2c2c",
                  marginBottom: "10px",
                  padding: "10px",
                  borderRadius: "8px"
                }}
              >
                <p>{note.content}</p>

                <button
                  onClick={() => {
                    setText(note.content);
                    setEditId(note.id);
                  }}
                  style={{
                    marginRight: "5px",
                    background: "#2196F3",
                    color: "white",
                    border: "none",
                    padding: "5px 10px",
                    borderRadius: "5px",
                    cursor: "pointer"
                  }}
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteNote(note.id)}
                  style={{
                    background: "#f44336",
                    color: "white",
                    border: "none",
                    padding: "5px 10px",
                    borderRadius: "5px",
                    cursor: "pointer"
                  }}
                >
                  Delete
                </button>
              </div>
            ))}
        </div>
      </div>

    </div>
  );
}

export default App;