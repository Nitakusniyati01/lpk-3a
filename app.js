
// ===== STATE =====
let todos = JSON.parse(localStorage.getItem("todos")) || [];

// ===== DOM ELEMENTS =====
const form = document.querySelector("#form-todo");
const input = document.querySelector("#input-todo");
const list = document.querySelector("#list-todo");
const stats = document.querySelector("#stats");

// ===== FUNCTIONS =====

// Menyimpan data ke localStorage
function simpan() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

// Menampilkan daftar tugas
function render() {
    list.innerHTML = "";

    // Jika belum ada tugas
    if (todos.length === 0) {
        list.innerHTML = `
            <li>
                <span class="teks">
                    Belum ada tugas. Tambahkan!
                </span>
            </li>
        `;

        stats.textContent = "0 tugas belum selesai";
        return;
    }

    // Menampilkan setiap tugas
    todos.forEach((todo) => {
        const li = document.createElement("li");

        if (todo.selesai) {
            li.classList.add("selesai");
        }

        li.innerHTML = `
            <input
                type="checkbox"
                ${todo.selesai ? "checked" : ""}
                data-id="${todo.id}"
            >

            <span class="teks">${todo.teks}</span>

            <button
                type="button"
                class="hapus"
                data-id="${todo.id}"
            >
                Hapus
            </button>
        `;

        list.appendChild(li);
    });

    // Menghitung tugas yang belum selesai
    const belum = todos.filter((t) => !t.selesai).length;

    stats.textContent = `${belum} tugas belum selesai`;
}

// Menambahkan tugas
function tambahTodo(teks) {
    todos.push({
        id: Date.now(),
        teks: teks.trim(),
        selesai: false
    });

    simpan();
    render();
}

// Menghapus tugas
function hapusTodo(id) {
    todos = todos.filter((t) => t.id !== id);

    simpan();
    render();
}

// Mengubah status tugas
function toggleSelesai(id) {
    const todo = todos.find((t) => t.id === id);

    if (todo) {
        todo.selesai = !todo.selesai;

        simpan();
        render();
    }
}

// ===== EVENTS =====

// Event untuk menambahkan tugas
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const teks = input.value.trim();

    if (teks !== "") {
        tambahTodo(teks);
        input.value = "";
        input.focus();
    }
});

// Event untuk checkbox
list.addEventListener("change", (e) => {
    if (e.target.type === "checkbox") {
        toggleSelesai(Number(e.target.dataset.id));
    }
});

// Event untuk menghapus tugas
list.addEventListener("click", (e) => {
    if (e.target.classList.contains("hapus")) {
        const id = Number(e.target.dataset.id);

        hapusTodo(id);
    }
});

// ===== INIT =====
render();
