import { useState } from "react";

export default function TodoList({ todos = [], onHapus, onToggle, onEdit }) {
  const [editingId, setEditingId] = useState(null);
  const [editTeks, setEditTeks] = useState("");
  const [filter, setFilter] = useState("semua"); // "semua" | "aktif" | "selesai"

  const handleStartEdit = (todo) => {
    setEditingId(todo.id);
    setEditTeks(todo.teks);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditTeks("");
  };

  const handleSaveEdit = (id) => {
    const clean = editTeks.trim();
    if (clean) {
      onEdit(id, clean);
    }
    setEditingId(null);
    setEditTeks("");
  };

  const handleKeyDown = (e, id) => {
    if (e.key === "Enter") {
      handleSaveEdit(id);
    } else if (e.key === "Escape") {
      handleCancelEdit();
    }
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === "aktif") return !todo.selesai;
    if (filter === "selesai") return todo.selesai;
    return true;
  });

  return (
    <div className="todo-list-section">
      <div className="list-header">
        <h2 className="list-title">Daftar Tugas</h2>
        <div className="filter-tabs">
          <button
            type="button"
            className={`filter-btn ${filter === "semua" ? "active" : ""}`}
            onClick={() => setFilter("semua")}
          >
            Semua ({todos.length})
          </button>
          <button
            type="button"
            className={`filter-btn ${filter === "aktif" ? "active" : ""}`}
            onClick={() => setFilter("aktif")}
          >
            Belum Selesai ({todos.filter((t) => !t.selesai).length})
          </button>
          <button
            type="button"
            className={`filter-btn ${filter === "selesai" ? "active" : ""}`}
            onClick={() => setFilter("selesai")}
          >
            Selesai ({todos.filter((t) => t.selesai).length})
          </button>
        </div>
      </div>

      {filteredTodos.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">
            {filter === "selesai" ? "🎯" : filter === "aktif" ? "✨" : "📝"}
          </div>
          <p className="empty-text">
            {todos.length === 0
              ? "Belum ada tugas. Tambahkan tugas pertamamu di atas!"
              : filter === "aktif"
              ? "Hebat! Tidak ada tugas yang belum selesai."
              : filter === "selesai"
              ? "Belum ada tugas yang diselesaikan. Semangat!"
              : "Tidak ada tugas ditemukan."}
          </p>
        </div>
      ) : (
        <ul className="todo-list">
          {filteredTodos.map((todo) => {
            const isEditing = editingId === todo.id;

            return (
              <li
                key={todo.id}
                className={`todo-item ${todo.selesai ? "is-completed" : ""} ${
                  isEditing ? "is-editing" : ""
                }`}
              >
                {isEditing ? (
                  <div className="edit-form-group">
                    <input
                      type="text"
                      className="edit-input"
                      value={editTeks}
                      onChange={(e) => setEditTeks(e.target.value)}
                      onKeyDown={(e) => handleKeyDown(e, todo.id)}
                      autoFocus
                    />
                    <div className="edit-actions">
                      <button
                        type="button"
                        className="btn-action btn-simpan"
                        onClick={() => handleSaveEdit(todo.id)}
                        title="Simpan Perubahan (Enter)"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                        <span>Simpan</span>
                      </button>
                      <button
                        type="button"
                        className="btn-action btn-batal"
                        onClick={handleCancelEdit}
                        title="Batal (Esc)"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <line x1="18" y1="6" x2="6" y2="18"></line>
                          <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                        <span>Batal</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <button
                      type="button"
                      className={`btn-checkbox ${todo.selesai ? "checked" : ""}`}
                      onClick={() => onToggle(todo.id)}
                      title={
                        todo.selesai
                          ? "Tandai belum selesai"
                          : "Tandai tugas selesai"
                      }
                      aria-label="Toggle status tugas"
                    >
                      {todo.selesai && (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                      )}
                    </button>

                    <span
                      className="todo-text"
                      onClick={() => onToggle(todo.id)}
                      title="Klik untuk mengubah status"
                    >
                      {todo.teks}
                    </span>

                    <div className="item-actions">
                      <button
                        type="button"
                        className="btn-action btn-edit"
                        onClick={() => handleStartEdit(todo)}
                        title="Edit Tugas"
                        aria-label="Edit tugas"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                        </svg>
                        <span>Edit</span>
                      </button>

                      <button
                        type="button"
                        className="btn-action btn-hapus"
                        onClick={() => onHapus(todo.id)}
                        title="Hapus Tugas"
                        aria-label="Hapus tugas"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polyline points="3 6 5 6 21 6"></polyline>
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                          <line x1="10" y1="11" x2="10" y2="17"></line>
                          <line x1="14" y1="11" x2="14" y2="17"></line>
                        </svg>
                        <span>Hapus</span>
                      </button>
                    </div>
                  </>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
