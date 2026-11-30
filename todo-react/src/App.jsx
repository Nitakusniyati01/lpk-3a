import { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import TodoStats from "./components/TodoStats";
import "./App.css";

export default function App() {
  // Inisialisasi state dari LocalStorage secara lazy agar tidak ter-overwrite saat initial render
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem("todos");
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error("Gagal membaca data dari LocalStorage:", error);
      return [];
    }
  });

  // Menyimpan data ke LocalStorage setiap ada perubahan pada state todos
  useEffect(() => {
    try {
      localStorage.setItem("todos", JSON.stringify(todos));
    } catch (error) {
      console.error("Gagal menyimpan data ke LocalStorage:", error);
    }
  }, [todos]);

  // Fungsi menambahkan tugas baru
  const tambah = (teks) => {
    const baru = {
      id: Date.now(),
      teks: teks.trim(),
      selesai: false,
    };
    setTodos((prevTodos) => [baru, ...prevTodos]);
  };

  // Fungsi mengedit teks tugas
  const edit = (id, teksBaru) => {
    setTodos((prevTodos) =>
      prevTodos.map((t) =>
        t.id === id ? { ...t, teks: teksBaru.trim() } : t
      )
    );
  };

  // Fungsi menghapus tugas
  const hapus = (id) => {
    setTodos((prevTodos) => prevTodos.filter((t) => t.id !== id));
  };

  // Fungsi mengubah status selesai tugas
  const toggle = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((t) =>
        t.id === id ? { ...t, selesai: !t.selesai } : t
      )
    );
  };

  return (
    <div className="app-container">
      <main className="todo-card">
        <header className="app-header">
          <div className="header-badge">React To-Do Application</div>
          <h1 className="header-title">📝 Daftar Tugas Harian</h1>
          <p className="header-subtitle">
            Kelola aktivitasmu dengan mudah, rapi, dan teratur setiap hari.
          </p>
        </header>

        <TodoStats todos={todos} />

        <TodoForm onTambah={tambah} />

        <TodoList
          todos={todos}
          onHapus={hapus}
          onToggle={toggle}
          onEdit={edit}
        />
      </main>

      <footer className="app-footer">
        <p>To-Do List React • Data tersimpan otomatis di LocalStorage</p>
      </footer>
    </div>
  );
}
